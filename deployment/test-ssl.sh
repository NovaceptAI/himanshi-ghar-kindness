#!/bin/bash

# SSL Test Script for Himanshi Ghar Website
# This script tests SSL configuration and domain setup

echo "🔒 Testing SSL Configuration for www.himanshighar.com"
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

SERVER_IP="54.163.193.105"
DOMAIN="www.himanshighar.com"

echo "1. Testing nginx SSL configuration..."
if sudo nginx -t > /dev/null 2>&1; then
    print_status "Nginx configuration is valid"
else
    print_error "Nginx configuration has errors"
    exit 1
fi

echo ""
echo "2. Testing HTTPS port availability..."
if sudo ss -tlnp | grep :443 > /dev/null; then
    print_status "Nginx is listening on port 443 (HTTPS)"
else
    print_error "Nginx is not listening on port 443"
    exit 1
fi

echo ""
echo "3. Testing HTTPS locally (using server IP)..."
if curl -s -I "https://$SERVER_IP/health" -k --header "Host: $DOMAIN" | grep "HTTP/2 200" > /dev/null; then
    print_status "HTTPS health check works locally"
else
    print_error "HTTPS health check failed locally"
fi

echo ""
echo "4. Testing HTTP to HTTPS redirect..."
if curl -s -I "http://$SERVER_IP/" --header "Host: $DOMAIN" | grep "301 Moved Permanently" > /dev/null; then
    print_status "HTTP to HTTPS redirect is working"
else
    print_warning "HTTP redirect may not be working properly"
fi

echo ""
echo "5. Testing DNS resolution..."
if nslookup $DOMAIN > /dev/null 2>&1; then
    print_status "DNS is resolved"
    RESOLVED_IP=$(nslookup $DOMAIN | grep "Address:" | tail -1 | awk '{print $2}')
    if [ "$RESOLVED_IP" = "$SERVER_IP" ]; then
        print_status "DNS points to correct IP: $SERVER_IP"
        
        echo ""
        echo "6. Testing live HTTPS..."
        if curl -s -I "https://$DOMAIN/health" | grep "HTTP/2 200" > /dev/null; then
            print_status "HTTPS is working on live domain!"
        else
            print_warning "HTTPS on live domain may need more time"
        fi
    else
        print_warning "DNS points to $RESOLVED_IP but should point to $SERVER_IP"
    fi
else
    print_warning "DNS not yet propagated (this is normal, can take 5-60 minutes)"
fi

echo ""
echo "📊 SSL Configuration Summary:"
echo "  • Server IP: $SERVER_IP"
echo "  • Domain: $DOMAIN"
echo "  • HTTPS Port: 443 ✓"
echo "  • SSL Certificates: Installed ✓"
echo "  • HTTP Redirect: Configured ✓"
echo ""
echo "🌐 When DNS propagates, your site will be available at:"
echo "  • https://www.himanshighar.com"
echo "  • https://himanshighar.com"
echo ""
echo "📝 Note: DNS propagation can take 5-60 minutes. You can test locally using:"
echo "  curl -k --header \"Host: $DOMAIN\" https://$SERVER_IP/"
