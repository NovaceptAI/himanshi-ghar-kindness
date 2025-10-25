#!/bin/bash

# Himanshi Ghar Website Setup Script
# This script sets up the production environment for the website

set -e  # Exit on any error

echo "🚀 Setting up Himanshi Ghar Website..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
PROJECT_DIR="/home/ubuntu/projects/himanshi-ghar-kindness"
NGINX_SITES_AVAILABLE="/etc/nginx/sites-available"
NGINX_SITES_ENABLED="/etc/nginx/sites-enabled"
SYSTEMD_DIR="/etc/systemd/system"

print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   print_error "This script should not be run as root. Please run as a regular user with sudo privileges."
   exit 1
fi

echo "📋 Pre-flight checks..."

# Check if required packages are installed
check_package() {
    if dpkg -l | grep -q "^ii  $1 "; then
        print_status "$1 is installed"
    else
        print_warning "$1 is not installed. Installing..."
        sudo apt-get update && sudo apt-get install -y $1
    fi
}

# Update system packages
print_status "Updating system packages..."
sudo apt-get update

# Install required system packages
echo "📦 Installing required packages..."
check_package "nginx"
check_package "python3"
check_package "python3-pip"
check_package "python3-venv"
check_package "nodejs"
check_package "npm"

# Create necessary directories
echo "📁 Creating directories..."
sudo mkdir -p /var/log/gunicorn
sudo mkdir -p /var/run/gunicorn
sudo chown $USER:$USER /var/log/gunicorn
sudo chown $USER:$USER /var/run/gunicorn

# Navigate to project directory
cd $PROJECT_DIR

# Install Node.js dependencies and build frontend
echo "🔨 Building frontend..."
if [ ! -d "node_modules" ]; then
    npm install
fi
npm run build
print_status "Frontend built successfully"

# Fix permissions for nginx to access static files
echo "🔒 Setting up file permissions for nginx..."
chmod +x /home/ubuntu
chmod +x /home/ubuntu/projects
chmod -R +r $PROJECT_DIR/dist
find $PROJECT_DIR -type d -exec chmod +x {} \;
print_status "File permissions configured"

# Create Python virtual environment
echo "🐍 Setting up Python environment..."
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate

# Install Python dependencies
pip install --upgrade pip
pip install -r requirements.txt
print_status "Python dependencies installed"

# Create systemd service file
echo "⚙️ Creating systemd service..."
sudo tee $SYSTEMD_DIR/himanshi-ghar.service > /dev/null <<EOF
[Unit]
Description=Himanshi Ghar Website
After=network.target

[Service]
Type=notify
User=$USER
Group=$USER
RuntimeDirectory=gunicorn
PIDFile=/var/run/gunicorn/himanshi-ghar.pid
WorkingDirectory=$PROJECT_DIR
Environment=PATH=$PROJECT_DIR/venv/bin
ExecStart=$PROJECT_DIR/venv/bin/gunicorn --config gunicorn.conf.py app:app
ExecReload=/bin/kill -s HUP \$MAINPID
KillMode=mixed
TimeoutStopSec=5
PrivateTmp=true
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

print_status "Systemd service created"

# Configure nginx
echo "🌐 Configuring nginx..."
sudo cp nginx.conf $NGINX_SITES_AVAILABLE/himanshi-ghar

# Remove default nginx site if it exists
if [ -L $NGINX_SITES_ENABLED/default ]; then
    sudo rm $NGINX_SITES_ENABLED/default
    print_status "Removed default nginx site"
fi

# Enable the site
sudo ln -sf $NGINX_SITES_AVAILABLE/himanshi-ghar $NGINX_SITES_ENABLED/
print_status "Nginx site configured"

# Test nginx configuration
if sudo nginx -t; then
    print_status "Nginx configuration is valid"
else
    print_error "Nginx configuration is invalid"
    exit 1
fi

# Enable and start services
echo "🔧 Starting services..."
sudo systemctl daemon-reload
sudo systemctl enable himanshi-ghar
sudo systemctl start himanshi-ghar
sudo systemctl enable nginx
sudo systemctl restart nginx

# Check service status
if sudo systemctl is-active --quiet himanshi-ghar; then
    print_status "Himanshi Ghar service is running"
else
    print_error "Himanshi Ghar service failed to start"
    sudo systemctl status himanshi-ghar
    exit 1
fi

if sudo systemctl is-active --quiet nginx; then
    print_status "Nginx is running"
else
    print_error "Nginx failed to start"
    sudo systemctl status nginx
    exit 1
fi

# Get server IP
SERVER_IP=$(curl -s ifconfig.me || curl -s ipinfo.io/ip || hostname -I | cut -d' ' -f1)

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📊 Service Status:"
echo "  • Application: http://$SERVER_IP"
echo "  • Health Check: http://$SERVER_IP/health"
echo "  • API Status: http://$SERVER_IP/api/status"
echo ""
echo "🔧 Management Commands:"
echo "  • Restart app: sudo systemctl restart himanshi-ghar"
echo "  • View logs: sudo journalctl -u himanshi-ghar -f"
echo "  • Restart nginx: sudo systemctl restart nginx"
echo ""
echo "📝 Next Steps:"
echo "  • Update DNS to point www.himanshighar.com to $SERVER_IP"
echo "  • Configure SSL certificates when ready"
echo "  • Monitor logs for any issues"
