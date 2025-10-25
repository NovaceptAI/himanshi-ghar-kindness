#!/bin/bash

# Himanshi Ghar Website Management Script
# This script provides common management tasks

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

show_help() {
    echo "Himanshi Ghar Website Management Script"
    echo ""
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  status      Show service status"
    echo "  logs        Show recent logs"
    echo "  restart     Restart the application"
    echo "  stop        Stop the application"
    echo "  start       Start the application"
    echo "  health      Check application health"
    echo "  nginx       Manage nginx (status|restart|reload)"
    echo "  help        Show this help message"
    echo ""
}

show_status() {
    echo "📊 Service Status:"
    echo ""
    
    # Application service
    if sudo systemctl is-active --quiet himanshi-ghar; then
        print_status "Himanshi Ghar application is running"
    else
        print_error "Himanshi Ghar application is not running"
    fi
    
    # Nginx service
    if sudo systemctl is-active --quiet nginx; then
        print_status "Nginx is running"
    else
        print_error "Nginx is not running"
    fi
    
    echo ""
    echo "🔧 Detailed Status:"
    sudo systemctl status himanshi-ghar --no-pager -l
    echo ""
    sudo systemctl status nginx --no-pager -l
}

show_logs() {
    echo "📝 Recent Application Logs:"
    sudo journalctl -u himanshi-ghar --no-pager -n 50
}

restart_app() {
    print_info "Restarting Himanshi Ghar application..."
    sudo systemctl restart himanshi-ghar
    sleep 2
    
    if sudo systemctl is-active --quiet himanshi-ghar; then
        print_status "Application restarted successfully"
    else
        print_error "Failed to restart application"
        sudo systemctl status himanshi-ghar --no-pager
    fi
}

stop_app() {
    print_info "Stopping Himanshi Ghar application..."
    sudo systemctl stop himanshi-ghar
    print_status "Application stopped"
}

start_app() {
    print_info "Starting Himanshi Ghar application..."
    sudo systemctl start himanshi-ghar
    sleep 2
    
    if sudo systemctl is-active --quiet himanshi-ghar; then
        print_status "Application started successfully"
    else
        print_error "Failed to start application"
        sudo systemctl status himanshi-ghar --no-pager
    fi
}

health_check() {
    print_info "Performing health check..."
    
    # Check if services are running
    if ! sudo systemctl is-active --quiet himanshi-ghar; then
        print_error "Application service is not running"
        return 1
    fi
    
    if ! sudo systemctl is-active --quiet nginx; then
        print_error "Nginx service is not running"
        return 1
    fi
    
    # Check HTTP endpoints
    if curl -f -s "http://localhost/health" > /dev/null; then
        print_status "Health endpoint is responding"
    else
        print_error "Health endpoint is not responding"
        return 1
    fi
    
    if curl -f -s "http://localhost/api/status" > /dev/null; then
        print_status "API status endpoint is responding"
    else
        print_warning "API status endpoint is not responding"
    fi
    
    # Get server IP
    SERVER_IP=$(curl -s ifconfig.me || curl -s ipinfo.io/ip || hostname -I | cut -d' ' -f1)
    
    print_status "All health checks passed"
    echo ""
    echo "🌐 Access URLs:"
    echo "  • Website: http://$SERVER_IP"
    echo "  • Health: http://$SERVER_IP/health"
    echo "  • API Status: http://$SERVER_IP/api/status"
}

manage_nginx() {
    case "$2" in
        "status")
            sudo systemctl status nginx --no-pager
            ;;
        "restart")
            print_info "Restarting nginx..."
            sudo systemctl restart nginx
            print_status "Nginx restarted"
            ;;
        "reload")
            print_info "Reloading nginx configuration..."
            sudo nginx -t && sudo systemctl reload nginx
            print_status "Nginx configuration reloaded"
            ;;
        *)
            echo "Usage: $0 nginx [status|restart|reload]"
            ;;
    esac
}

# Main script logic
case "$1" in
    "status")
        show_status
        ;;
    "logs")
        show_logs
        ;;
    "restart")
        restart_app
        ;;
    "stop")
        stop_app
        ;;
    "start")
        start_app
        ;;
    "health")
        health_check
        ;;
    "nginx")
        manage_nginx "$@"
        ;;
    "help"|"--help"|"-h")
        show_help
        ;;
    "")
        show_help
        ;;
    *)
        print_error "Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac
