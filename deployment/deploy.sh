#!/bin/bash

# Himanshi Ghar Website Deployment Script
# This script handles deployment updates (rebuild and restart)

set -e  # Exit on any error

echo "🚀 Deploying Himanshi Ghar Website updates..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Configuration
PROJECT_DIR="/home/ubuntu/projects/himanshi-ghar-kindness"

# Navigate to project directory
cd $PROJECT_DIR

# Check if this is the first deployment
if ! sudo systemctl is-enabled himanshi-ghar &>/dev/null; then
    print_error "Service not set up. Please run deployment/setup.sh first."
    exit 1
fi

print_info "Starting deployment process..."

# Pull latest changes (if this is a git repository)
if [ -d ".git" ]; then
    print_info "Pulling latest changes from git..."
    git pull origin main || git pull origin master || print_warning "Git pull failed or not needed"
fi

# Install/update Node.js dependencies
print_info "Updating frontend dependencies..."
npm install

# Build frontend
print_info "Building frontend..."
npm run build
print_status "Frontend built successfully"

# Generate favicons from dog2.jpg
print_info "Generating favicons from dog2.jpg..."
if [ -f "$PROJECT_DIR/dist/assets/dog2.jpg" ]; then
    ./deployment/generate-favicon.sh
    print_status "Favicons generated successfully"
else
    print_warning "dog2.jpg not found, skipping favicon generation"
fi

# Fix permissions for nginx to access static files
print_info "Ensuring proper file permissions..."
chmod +x /home/ubuntu
chmod +x /home/ubuntu/projects
chmod -R +r $PROJECT_DIR/dist
find $PROJECT_DIR -type d -exec chmod +x {} \;
print_status "File permissions verified"

# Activate Python virtual environment
print_info "Activating Python environment..."
source venv/bin/activate

# Update Python dependencies
print_info "Updating Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt
print_status "Python dependencies updated"

# Test the application configuration
print_info "Testing application..."
python -c "from app import app; print('✓ Flask app imports successfully')"

# Restart the application service
print_info "Restarting application service..."
sudo systemctl restart himanshi-ghar

# Wait a moment for the service to start
sleep 3

# Check if service is running
if sudo systemctl is-active --quiet himanshi-ghar; then
    print_status "Application service restarted successfully"
else
    print_error "Application service failed to restart"
    print_info "Checking service logs..."
    sudo journalctl -u himanshi-ghar --no-pager -n 20
    exit 1
fi

# Reload nginx configuration
print_info "Reloading nginx configuration..."
sudo nginx -t && sudo systemctl reload nginx
print_status "Nginx configuration reloaded"

# Health check
print_info "Performing health check..."
sleep 2

# Get server IP for health check
SERVER_IP=$(curl -s ifconfig.me || curl -s ipinfo.io/ip || hostname -I | cut -d' ' -f1)

# Test health endpoint
if curl -f -s "http://localhost/health" > /dev/null; then
    print_status "Health check passed"
else
    print_warning "Health check failed - checking service status"
    sudo systemctl status himanshi-ghar --no-pager
fi

# Show deployment summary
echo ""
echo "🎉 Deployment completed!"
echo ""
echo "📊 Service Status:"
echo "  • Application: http://$SERVER_IP"
echo "  • Health Check: http://$SERVER_IP/health"
echo "  • API Status: http://$SERVER_IP/api/status"
echo ""
echo "🔍 Monitoring:"
echo "  • View logs: sudo journalctl -u himanshi-ghar -f"
echo "  • Service status: sudo systemctl status himanshi-ghar"
echo ""

# Optional: Show recent logs
read -p "Show recent application logs? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    print_info "Recent application logs:"
    sudo journalctl -u himanshi-ghar --no-pager -n 10
fi
