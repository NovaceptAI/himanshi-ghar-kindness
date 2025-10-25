# Himanshi Ghar Website Deployment Guide

This guide covers the deployment of the Himanshi Ghar website using Flask, Gunicorn, and nginx on Ubuntu server.

## Architecture

```
Internet → nginx (Port 80/443) → Gunicorn (Port 5000) → Flask App
                ↓
        Static Files (dist/)
```

- **Frontend**: React + Vite (built to `dist/` directory)
- **Backend**: Flask (serves static files and API endpoints)
- **WSGI Server**: Gunicorn (production-grade Python application server)
- **Reverse Proxy**: nginx (handles static files, SSL, and proxying)

## Quick Setup

1. **Initial Setup** (run once):
   ```bash
   ./deployment/setup.sh
   ```

2. **Deploy Updates** (run for updates):
   ```bash
   ./deployment/deploy.sh
   ```

3. **Manage Services**:
   ```bash
   ./deployment/manage.sh status
   ./deployment/manage.sh health
   ./deployment/manage.sh logs
   ```

## Detailed Setup Instructions

### Prerequisites

- Ubuntu 20.04+ server
- User with sudo privileges
- Domain name pointed to server IP (optional for initial setup)

### 1. Initial Server Setup

The setup script will automatically install and configure:
- nginx
- Python 3 + pip + venv
- Node.js + npm
- Required system packages

### 2. Application Structure

```
himanshi-ghar-kindness/
├── app.py                 # Flask application
├── gunicorn.conf.py      # Gunicorn configuration
├── nginx.conf            # nginx site configuration
├── requirements.txt      # Python dependencies
├── dist/                 # Built React application
├── deployment/           # Deployment scripts
│   ├── setup.sh         # Initial setup
│   ├── deploy.sh        # Deployment updates
│   └── manage.sh        # Service management
└── venv/                # Python virtual environment
```

### 3. Services

The deployment creates a systemd service:
- **Service name**: `himanshi-ghar`
- **Service file**: `/etc/systemd/system/himanshi-ghar.service`
- **Logs**: `/var/log/gunicorn/`

### 4. nginx Configuration

- **Site config**: `/etc/nginx/sites-available/himanshi-ghar`
- **Enabled**: `/etc/nginx/sites-enabled/himanshi-ghar`
- **Serves**: Static files directly, proxies API/app requests to Gunicorn

## Management Commands

### Service Management
```bash
# Check status
sudo systemctl status himanshi-ghar
sudo systemctl status nginx

# Start/Stop/Restart
sudo systemctl start himanshi-ghar
sudo systemctl stop himanshi-ghar
sudo systemctl restart himanshi-ghar

# View logs
sudo journalctl -u himanshi-ghar -f
```

### Using Management Script
```bash
# Show service status
./deployment/manage.sh status

# View recent logs
./deployment/manage.sh logs

# Restart application
./deployment/manage.sh restart

# Health check
./deployment/manage.sh health

# nginx management
./deployment/manage.sh nginx status
./deployment/manage.sh nginx restart
./deployment/manage.sh nginx reload
```

## Deployment Workflow

### For Code Updates:
1. Update your code (git pull, or direct file changes)
2. Run deployment script:
   ```bash
   ./deployment/deploy.sh
   ```

### What the deployment script does:
1. Pulls latest git changes (if git repo)
2. Installs/updates npm dependencies
3. Builds React frontend (`npm run build`)
4. Updates Python dependencies
5. Restarts the application service
6. Reloads nginx configuration
7. Performs health checks

## URL Structure

Once deployed, the following URLs will be available:

- **Main Website**: `http://your-server-ip/`
- **Health Check**: `http://your-server-ip/health`
- **API Status**: `http://your-server-ip/api/status`
- **API Endpoints**: `http://your-server-ip/api/*`

When domain is configured:
- **Main Website**: `http://www.himanshighar.com/`
- **Health Check**: `http://www.himanshighar.com/health`

## SSL Configuration (Future)

To add SSL certificates:

1. Obtain SSL certificates for `www.himanshighar.com`
2. Update `nginx.conf` to uncomment the HTTPS server block
3. Add certificate paths:
   ```nginx
   ssl_certificate /path/to/certificate.crt;
   ssl_certificate_key /path/to/private.key;
   ```
4. Reload nginx: `sudo systemctl reload nginx`

## Monitoring and Troubleshooting

### Log Locations
- **Application logs**: `sudo journalctl -u himanshi-ghar -f`
- **Gunicorn logs**: `/var/log/gunicorn/himanshi-ghar-*.log`
- **nginx logs**: `/var/log/nginx/access.log` and `/var/log/nginx/error.log`

### Common Issues

1. **Service won't start**:
   ```bash
   sudo systemctl status himanshi-ghar
   sudo journalctl -u himanshi-ghar --no-pager -n 20
   ```

2. **nginx configuration errors**:
   ```bash
   sudo nginx -t
   ```

3. **Port conflicts**:
   ```bash
   sudo netstat -tlnp | grep :5000
   sudo netstat -tlnp | grep :80
   ```

4. **Permission issues**:
   ```bash
   sudo chown -R $USER:$USER /home/ubuntu/projects/himanshi-ghar-kindness
   sudo chown $USER:$USER /var/log/gunicorn
   sudo chown $USER:$USER /var/run/gunicorn
   ```

### Health Checks

The application provides health check endpoints:
- `/health` - Basic health check
- `/api/status` - API status check

### Performance Monitoring

Monitor key metrics:
- Response times
- Memory usage: `free -h`
- CPU usage: `top`
- Disk usage: `df -h`
- Service status: `./deployment/manage.sh status`

## Security Considerations

Current security measures:
- nginx security headers
- Gunicorn running as non-root user
- Private PID and log files
- Gzip compression
- Static file caching

For production:
- Add SSL/TLS certificates
- Configure firewall (ufw)
- Regular security updates
- Monitor access logs
- Consider fail2ban for brute force protection

## Backup Strategy

Important files to backup:
- Application code: `/home/ubuntu/projects/himanshi-ghar-kindness/`
- nginx configuration: `/etc/nginx/sites-available/himanshi-ghar`
- Systemd service: `/etc/systemd/system/himanshi-ghar.service`
- SSL certificates (when added)

## Support

For issues or questions:
1. Check the logs first
2. Run health checks
3. Verify service status
4. Check nginx configuration

Remember to test changes in a development environment first!
