#!/bin/bash

# DNS Configuration Checker for Himanshi Ghar

echo "🌐 DNS Configuration Checker for himanshighar.com"
echo "================================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

print_status() { echo -e "${GREEN}✓${NC} $1"; }
print_warning() { echo -e "${YELLOW}⚠${NC} $1"; }
print_error() { echo -e "${RED}✗${NC} $1"; }
print_info() { echo -e "${BLUE}ℹ${NC} $1"; }

EXPECTED_IP="54.163.193.105"

echo "Expected IP: $EXPECTED_IP"
echo ""

# Test different DNS servers
DNS_SERVERS=("8.8.8.8" "1.1.1.1" "208.67.222.222")

for dns in "${DNS_SERVERS[@]}"; do
    echo "Testing with DNS server: $dns"
    
    # Test root domain
    echo -n "  himanshighar.com: "
    ROOT_IP=$(dig +short himanshighar.com @$dns)
    if [ "$ROOT_IP" = "$EXPECTED_IP" ]; then
        print_status "Points to $ROOT_IP"
    elif [ -z "$ROOT_IP" ]; then
        print_warning "No A record found"
    else
        print_error "Points to $ROOT_IP (should be $EXPECTED_IP)"
    fi
    
    # Test www subdomain
    echo -n "  www.himanshighar.com: "
    WWW_IP=$(dig +short www.himanshighar.com @$dns)
    if [ "$WWW_IP" = "$EXPECTED_IP" ]; then
        print_status "Points to $WWW_IP"
    elif [ -z "$WWW_IP" ]; then
        print_warning "No A record found"
    else
        print_error "Points to $WWW_IP (should be $EXPECTED_IP)"
    fi
    
    echo ""
done

echo "📝 Summary:"
echo "============"

# Final check
ROOT_RESOLVED=$(dig +short himanshighar.com @8.8.8.8)
WWW_RESOLVED=$(dig +short www.himanshighar.com @8.8.8.8)

if [ "$ROOT_RESOLVED" = "$EXPECTED_IP" ]; then
    print_status "Root domain (himanshighar.com) is correctly configured"
else
    print_error "Root domain (himanshighar.com) needs to be configured"
    echo "    Add A record: himanshighar.com → $EXPECTED_IP"
fi

if [ "$WWW_RESOLVED" = "$EXPECTED_IP" ]; then
    print_status "WWW subdomain (www.himanshighar.com) is correctly configured"
else
    print_error "WWW subdomain (www.himanshighar.com) needs to be configured"
    echo "    Add A record: www → $EXPECTED_IP"
fi

echo ""
echo "🔧 Action Required:"
echo "==================="
echo "In your Google Domains DNS settings, add:"
echo "  1. Host: www, Type: A, Data: $EXPECTED_IP"
echo "  2. Verify Host: himanshighar.com, Type: A, Data: $EXPECTED_IP exists"
echo ""
echo "💡 Tip: DNS changes can take 5-60 minutes to propagate globally"
