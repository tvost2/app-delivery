/**
 * PEDEUDI - Production-Ready SaaS Marketplace
 * 
 * Folder Structure for Enterprise Scalability
 * 
 * /backend
 *   /src
 *     /common              # Shared cross-module code
 *       /decorators        # Custom decorators (@Auth, @RateLimit, etc.)
 *       /filters           # Global exception filters
 *       /guards            # Authentication/Authorization guards
 *       /interceptors      # Request/Response interceptors
 *       /pipes             # Validation pipes
 *       /middleware        # HTTP middleware
 *       /interfaces        # Global interfaces/types
 *       /utils             # Helper functions
 *       /constants         # App constants
 *     /modules
 *       /auth              # Authentication & JWT
 *       /users             # User management
 *       /restaurants       # Restaurant CRUD & dashboard
 *       /cities            # City management
 *       /neighborhoods     # Neighborhood management
 *       /orders            # Order processing & webhooks
 *       /products          # Product catalog
 *       /categories        # Product categories
 *       /subscriptions     # Stripe subscriptions
 *       /payments          # Payment processing
 *       /analytics         # Dashboard analytics
 *       /notifications     # Email, SMS, push
 *     /database
 *       /prisma            # Prisma client & migrations
 *       /seeds             # Database seeders
 *     /gateways            # WebSocket gateways for real-time
 *     /config              # Environment & app configuration
 *     /main.ts
 *   /Dockerfile
 *   /docker-compose.yml
 *   /package.json
 * 
 * /frontend
 *   /src
 *     /layouts             # Layout wrappers (DashboardLayout, etc.)
 *     /pages               # Page components (grouped by feature)
 *       /auth
 *       /dashboard
 *       /marketplace
 *       /admin
 *     /components          # Reusable UI components
 *       /common            # Buttons, modals, forms, etc.
 *       /restaurant        # Restaurant-specific components
 *       /order             # Order-specific components
 *     /hooks               # Custom React hooks
 *     /contexts            # Global state (cart, auth, etc.)
 *     /services            # API clients & external services
 *     /utils               # Helpers & utilities
 *     /types               # TypeScript types
 *     /App.jsx
 *     /main.jsx
 *   /public
 *     /manifest.json
 *     /sw.js
 *   /Dockerfile
 *   /vite.config.js
 *   /package.json
 * 
 * /infra
 *   /nginx
 *     /nginx.conf          # Production Nginx config
 *     /ssl                 # SSL certificates (Cloudflare origin)
 *   /docker-compose.yml    # Orchestration
 *   /docker-compose.prod.yml # Production overrides
 *   /scripts
 *     /deploy.sh
 *     /backup.sh
 * 
 * This structure supports:
 * ✅ Microservices migration later
 * ✅ Feature-based modularity
 * ✅ Team scaling (each module = team)
 * ✅ Testing at module level
 * ✅ Shared code isolation
 * ✅ Easy feature toggles
 * ✅ Clear dependencies
 */

export const FOLDER_STRUCTURE = {};
