#!/bin/bash
# PEDEUDI - Quick Start Script
# Date: March 28, 2026
# Status: Fully automated startup

echo "======================================"
echo "🚀 PEDEUDI - APPLICATION STARTUP"
echo "======================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_step() {
    echo -e "${BLUE}==> $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warn() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Step 1: Check prerequisites
print_step "Checking prerequisites..."

if ! command -v node &> /dev/null; then
    print_warn "Node.js not found. Please install Node.js first."
    exit 1
fi

if ! command -v npm &> /dev/null; then
    print_warn "npm not found. Please install npm first."
    exit 1
fi

print_success "Node.js $(node --version) found"
print_success "npm $(npm --version) found"
echo ""

# Step 2: Check backend
print_step "Checking backend..."
if [ ! -d "e:\sas\pedeudi-backend/node_modules" ]; then
    print_warn "Dependencies not installed for backend"
    print_step "Installing backend dependencies..."
    cd e:\sas\pedeudi-backend && npm install
fi
print_success "Backend ready"
echo ""

# Step 3: Check frontend
print_step "Checking frontend..."
if [ ! -d "e:\sas\pedeudi-frontend/node_modules" ]; then
    print_warn "Dependencies not installed for frontend"
    print_step "Installing frontend dependencies..."
    cd e:\sas\pedeudi-frontend && npm install
fi
print_success "Frontend ready"
echo ""

# Step 4: Database
print_step "Checking database..."
cd e:\sas\pedeudi-backend
if [ ! -f "dev.db" ]; then
    print_warn "Database not found"
    print_step "Initializing database..."
    npm run prisma:seed
else
    print_success "Database found"
fi
echo ""

# Step 5: Start services
print_step "Starting services..."
print_step "Opening terminals..."
echo ""

print_warn "⚠️  MANUAL STEP REQUIRED FOR WINDOWS PowerShell:"
echo ""
echo "Open TWO PowerShell terminals and run:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd e:\sas\pedeudi-backend"
echo "  npx nest start --watch"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd e:\sas\pedeudi-frontend"
echo "  npm run dev"
echo ""
echo "Then access:"
echo -e "${GREEN}http://localhost:5173${NC}"
echo ""

print_success "Ready! Follow the steps above to start the application"
