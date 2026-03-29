# 🐳 PEDEUDI - DEPLOYMENT & PRODUCTION SETUP

## Phase 6: Production Hardening & Deployment

### Current Status
- Backend: ✅ Ready for deployment
- Frontend: ✅ Ready for deployment  
- Database: ✅ Ready for production migration
- WebSocket: ✅ Production-ready
- Security: 🟡 Need hardening (Phase 6 task)

---

## 📋 Pre-Deployment Checklist

### Backend Production Build
```bash
cd e:\sas\pedeudi-backend

# 1. Build production version
npm run build

# 2. Verify output
dir dist/
# Should contain compiled JavaScript

# 3. Test production build
npm run start:prod

# ✅ Should start on port 3000
```

### Frontend Production Build
```bash
cd e:\sas\pedeudi-frontend

# 1. Build for production
npm run build

# 2. Verify output
dir dist/
# Should contain optimized HTML, CSS, JS

# 3. Preview production build
npm run preview

# ✅ Should be available at http://localhost:4173
```

---

## 🐳 Docker Setup (Phase 6)

### Backend Dockerfile
```dockerfile
# e:\sas\pedeudi-backend\Dockerfile

FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev

# Copy source code
COPY . .

# Build application
RUN npm run build

# Expose port
EXPOSE 3000

# Start production server
CMD ["npm", "run", "start:prod"]
```

### Frontend Dockerfile
```dockerfile
# e:\sas\pedeudi-frontend\Dockerfile

FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
# e:\sas\docker-compose.yml

version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_DATABASE: pedeudi
      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD}
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

  backend:
    build: ./pedeudi-backend
    environment:
      DATABASE_URL: mysql://root:${DB_PASSWORD}@mysql:3306/pedeudi
      STRIPE_SECRET_KEY: ${STRIPE_SECRET_KEY}
      JWT_SECRET: ${JWT_SECRET}
      NODE_ENV: production
    ports:
      - "3000:3000"
    depends_on:
      - mysql

  frontend:
    build: ./pedeudi-frontend
    environment:
      VITE_API_URL: http://backend:3000
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mysql_data:
```

---

## 🔐 Security Hardening

### Environment Variables
```bash
# Create .env.production
DATABASE_URL=mysql://user:password@prod-db:3306/pedeudi
JWT_SECRET=your-very-secure-random-secret-key-min-32-chars
STRIPE_SECRET_KEY=sk_live_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
NODE_ENV=production
CORS_ORIGINS=https://app.pedeudi.com
API_PORT=3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### SSL/TLS Setup (nginx)
```nginx
# /etc/nginx/sites-available/pedeudi

server {
    listen 443 ssl http2;
    server_name app.pedeudi.com;

    ssl_certificate /etc/letsencrypt/live/app.pedeudi.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/app.pedeudi.com/privkey.pem;

    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Frontend proxy
    location / {
        proxy_pass http://frontend:80;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
    }

    # API proxy
    location /api {
        proxy_pass http://backend:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # WebSocket proxy
    location /socket.io {
        proxy_pass http://backend:3000/socket.io;
        proxy_http_version 1.1;
        proxy_buffering off;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name app.pedeudi.com;
    return 301 https://$server_name$request_uri;
}
```

### Database Backup
```bash
#!/bin/bash
# backup-database.sh

BACKUP_DIR="/backups/pedeudi"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup MySQL
mysqldump -u$DB_USER -p$DB_PASSWORD pedeudi > $BACKUP_DIR/pedeudi_$TIMESTAMP.sql

# Compress
gzip $BACKUP_DIR/pedeudi_$TIMESTAMP.sql

# Keep only last 7 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete

echo "Backup completed: $BACKUP_DIR/pedeudi_$TIMESTAMP.sql.gz"
```

---

## 📊 Monitoring & Logging

### PM2 Configuration
```javascript
// e:\sas\pedeudi-backend\ecosystem.config.js

module.exports = {
  apps: [
    {
      name: 'pedeudi-backend',
      script: 'dist/main.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production'
      },
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true
    }
  ]
};
```

### Error Logging
```typescript
// src/common/filters/http-exception.filter.ts

import { ExceptionFilter, Catch, ArgumentsHost, HttpException, Logger } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // Log to file
    this.logger.error(
      `HTTP ${status} Error: ${JSON.stringify(exceptionResponse)}`
    );

    response.status(status).json({
      statusCode: status,
      message: exceptionResponse['message'] || 'Internal Server Error',
      timestamp: new Date().toISOString(),
    });
  }
}
```

---

## 🚀 Deployment Steps

### Step 1: Prepare Production Database
```bash
# On production server
mysql -u root -p
> CREATE DATABASE pedeudi_prod;
> CREATE USER 'pedeudi'@'localhost' IDENTIFIED BY 'secure_password';
> GRANT ALL PRIVILEGES ON pedeudi_prod.* TO 'pedeudi'@'localhost';
> FLUSH PRIVILEGES;

# Run migrations
DATABASE_URL="mysql://pedeudi:password@localhost/pedeudi_prod" npm run migrate:prod
```

### Step 2: Build Applications
```bash
# Backend
cd pedeudi-backend
npm run build

# Frontend
cd ../pedeudi-frontend
npm run build
```

### Step 3: Deploy with Docker
```bash
# Build images
docker build -t pedeudi-backend ./pedeudi-backend
docker build -t pedeudi-frontend ./pedeudi-frontend

# Start services
docker-compose -f docker-compose.yml up -d

# Verify
docker ps
docker logs pedeudi-backend
```

### Step 4: Setup Reverse Proxy
```bash
# Install nginx
sudo apt install nginx

# Copy configuration
sudo cp nginx.conf /etc/nginx/sites-available/pedeudi
sudo ln -s /etc/nginx/sites-available/pedeudi /etc/nginx/sites-enabled/

# Setup SSL (Let's Encrypt)
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly -d app.pedeudi.com

# Test and enable
sudo nginx -t
sudo systemctl restart nginx
```

### Step 5: Setup Monitoring
```bash
# Install PM2 globally
npm install -g pm2

# Start application
pm2 start ecosystem.config.js

# Save startup script
pm2 startup
pm2 save

# Monitor
pm2 monit
```

---

## 🧪 Production Smoke Tests

### Health Check Endpoint
```bash
# Should return 200 OK
curl https://app.pedeudi.com/health

# Should return user data
curl -H "Authorization: Bearer $TOKEN" \
  https://app.pedeudi.com/api/v1/auth/validate
```

### WebSocket Test
```javascript
// Test in browser console
const socket = io('https://app.pedeudi.com', {
  query: { userId: 1, userType: 'RESTAURANT' }
});

socket.on('connect', () => console.log('✅ Connected'));
socket.on('error', (err) => console.log('❌ Error:', err));
```

### Database Verification
```bash
# Check database is running
mysql -u pedeudi -p pedeudi_prod -e "SELECT * FROM User LIMIT 1;"
```

---

## 📈 Performance Optimization

### Backend Optimization
```typescript
// Enable caching
import { CacheModule } from '@nestjs/cache-manager';

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true,
      ttl: 60 * 5, // 5 minutes
    }),
  ],
})
export class AppModule {}
```

### Frontend Optimization
```javascript
// vite.config.js
export default {
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
};
```

---

## 📞 Troubleshooting Production

### Container Not Starting
```bash
# Check logs
docker logs pedeudi-backend

# Verify environment variables
docker exec pedeudi-backend env | grep DATABASE_URL

# Restart container
docker restart pedeudi-backend
```

### WebSocket Connection Issues
```bash
# Check WebSocket proxy
curl -i -N -H "Connection: Upgrade" \
  -H "Upgrade: websocket" \
  https://app.pedeudi.com/socket.io/

# Check firewall
sudo ufw allow 443/tcp
```

---

## ✅ Deployment Checklist

- [ ] Environment variables configured
- [ ] SSL/TLS certificates obtained
- [ ] Database backup script created
- [ ] Docker images built and tested
- [ ] Reverse proxy configured
- [ ] Monitoring setup complete
- [ ] Health checks passing
- [ ] WebSocket connection verified
- [ ] Database migrations applied
- [ ] Smoke tests passing
- [ ] Backup verified
- [ ] Rollback plan documented

---

## 🎯 Post-Deployment

### Monitoring Metrics
```
- API Response Time: Target <200ms
- WebSocket Latency: Target <50ms
- Database Query Time: Target <100ms
- Server CPU: Target <60%
- Memory Usage: Target <70%
- Error Rate: Target <0.1%
```

### Scaling Strategy
```
Stage 1 (0-1000 users): Single server
Stage 2 (1000-5000 users): Load balanced (2-3 servers)
Stage 3 (5000+ users): Full distributed (auto-scaling)
```

---

**Phase 6 Deliverables**: Docker setup, security hardening, deployment scripts, monitoring
**Estimated Time**: 0.5 hours (after Phase 5)
**Priority**: HIGH - Required for production launch
