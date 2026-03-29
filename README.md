# Pedeudi - Complete App Scaffold

Full-stack marketplace for local commerce with cart, WhatsApp integration, and Docker deployment.

## Stack

- **Backend:** NestJS + Prisma + MySQL + JWT
- **Frontend:** React + Vite + Tailwind + PWA
- **Infra:** Docker Compose + Nginx
- **Features:** Multi-city support, restaurant profiles, product catalog, cart, WhatsApp orders

## Project Structure

```
pedeudi-backend/
  ├── src/
  │   ├── auth/          # JWT authentication
  │   ├── restaurants/   # Restaurant listing & detail
  │   ├── cities/        # City & neighborhood management
  │   ├── orders/        # Order creation & WhatsApp integration
  │   ├── stripe/        # Stripe webhooks
  │   ├── prisma/        # Database service
  │   └── common/        # Shared services (WhatsApp)
  ├── prisma/
  │   └── schema.prisma  # Database schema
  ├── Dockerfile
  ├── package.json
  └── .env.example

pedeudi-frontend/
  ├── src/
  │   ├── pages/         # Home, RestaurantDetail
  │   ├── components/    # RestaurantCard, CartSidebar
  │   ├── context/       # CartContext (global state)
  │   ├── services/      # API client
  │   └── App.jsx
  ├── public/
  │   ├── manifest.json  # PWA manifest
  │   └── sw.js          # Service Worker
  ├── Dockerfile
  ├── vite.config.js
  ├── tailwind.config.js
  └── package.json

infra/
  ├── docker-compose.yml # Full stack orchestration
  ├── nginx.conf         # Reverse proxy configuration
  └── docker-compose.prod.yml (optional)
```

## Quick Start (Local Dev)

### Backend

```powershell
cd .\backend
copy .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

Backend runs on `http://localhost:3000`

### Frontend

```powershell
cd .\frontend
copy .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Docker Compose (All Services)

From the project root:

```powershell
docker compose up -d --build
```

Services:
- **Frontend:** http://localhost:3001
- **Backend:** http://localhost:3000
- **MySQL:** localhost:3306
- **Nginx (reverse proxy):** http://localhost:80

## Database Migrations

Create a migration after schema changes:

```powershell
cd .\backend
npx prisma migrate dev --name your_migration_name
```

Deploy to production:

```powershell
npx prisma migrate deploy
```

## API Endpoints

### Auth
- `POST /auth/register` – Register new user/restaurant
- `POST /auth/login` – Login and get JWT

### Restaurants
- `GET /restaurants` – List all active restaurants
- `GET /restaurants/:id` – Get restaurant with categories & products
- `GET /restaurants/city/:cityId` – List restaurants in a city

### Cities
- `GET /cities` – List all cities
- `GET /cities/:id` – Get city with neighborhoods

### Orders
- `POST /orders` – Create order (from cart)
- `GET /orders` – List all orders
- `GET /orders/:id` – Get order details

Response for `POST /orders`:
```json
{
  "order": { ... },
  "whatsappLink": "https://wa.me/55XXXXXXXXXXX?text=..."
}
```

## Frontend Features

### Home Page
- List all restaurants with images, ratings, delivery time, delivery fee
- Filter by city (can be added)

### Restaurant Detail
- View all categories and products
- Add products to cart
- Show product details (price, description)

### Cart (Sidebar)
- Global cart state (Context API)
- Prevent multi-restaurant orders
- Input: customer name, WhatsApp, address
- "Enviar via WhatsApp" button opens WhatsApp pre-filled with order details

### PWA Support
- Offline-capable with Service Worker
- Add to Home Screen (manifest.json)
- Fast load times

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=mysql://pedeudi:pedeudi@db:3306/pedeudi
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
PORT=3000
NODE_ENV=production
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000
```

## Deployment to VPS

### Prerequisites
- VPS with Docker & Docker Compose installed
- Domain name (e.g., pedeudi.com.br)
- Cloudflare account (optional, for CDN/SSL)

### Steps

1. **Clone repo to VPS:**
   ```bash
   git clone <repo-url> /opt/pedeudi
   cd /opt/pedeudi
   ```

2. **Set environment variables:**
   ```bash
   cp backend/.env.example backend/.env
   # Edit with production values
   nano backend/.env
   ```

3. **Build and run:**
   ```bash
   docker compose up -d --build
   ```

4. **Nginx with SSL (via Cloudflare or Let's Encrypt):**
   - Option A: Use Cloudflare SSL/TLS (Flexible or Full)
   - Option B: Generate Let's Encrypt cert and update nginx.conf

5. **Backups:**
   ```bash
   docker compose exec db mysqldump -u pedeudi -p pedeudi > backup.sql
   ```

## Testing Stripe Webhooks (Local)

```bash
stripe listen --forward-to localhost:3000/stripe/webhook
stripe trigger checkout.session.completed
```

## Next Steps

1. **Add Restaurant Dashboard:**
   - View orders, accept/reject
   - Manage menu, update status
   - View analytics

2. **Payment Integration:**
   - Stripe recurring subscriptions for restaurants
   - Monthly/weekly plans

3. **Admin Panel:**
   - Manage cities, neighborhoods, restaurants
   - View platform analytics

4. **Mobile App:**
   - React Native (share code with web)
   - Notifications for restaurant & customer

5. **Advanced Features:**
   - Push notifications
   - Rating system
   - Promotions/coupons
   - Analytics & metrics

## Support & Issues

For questions or issues, open a GitHub issue or contact dev.

---

**Positioning:** "O app da cidade. Apoie comércio local."
