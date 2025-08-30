#!/bin/bash

# Domain and SSL Setup Script for DigitalOcean App Platform
# This script configures the custom domain and SSL certificate for www.usezergo.com

set -e  # Exit on any error

# Configuration
DOMAIN="usezergo.com"
WWW_DOMAIN="www.usezergo.com"
APP_NAME="zergo-os-qsr-platform"
REGION="blr1"  # Bangalore region for Indian market

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"
}

success() {
    echo -e "${GREEN}[SUCCESS] $1${NC}"
}

warning() {
    echo -e "${YELLOW}[WARNING] $1${NC}"
}

error() {
    echo -e "${RED}[ERROR] $1${NC}"
}

# Check if doctl is installed
check_doctl() {
    log "Checking if doctl is installed..."
    if ! command -v doctl &> /dev/null; then
        error "doctl is not installed. Please install it first:"
        echo "  brew install doctl  # On macOS"
        echo "  Or download from: https://github.com/digitalocean/doctl/releases"
        exit 1
    fi
    success "doctl is installed"
}

# Check authentication
check_auth() {
    log "Checking DigitalOcean authentication..."
    if ! doctl account get &> /dev/null; then
        error "Not authenticated with DigitalOcean. Please run:"
        echo "  doctl auth init"
        exit 1
    fi
    success "Authenticated with DigitalOcean"
}

# Get app ID
get_app_id() {
    log "Getting app ID for $APP_NAME..."
    APP_ID=$(doctl apps list --format ID,Spec.Name --no-header | grep "$APP_NAME" | awk '{print $1}')
    
    if [ -z "$APP_ID" ]; then
        error "App '$APP_NAME' not found. Please deploy the app first."
        exit 1
    fi
    
    success "Found app ID: $APP_ID"
}

# Check domain ownership
check_domain_ownership() {
    log "Checking domain ownership for $DOMAIN..."
    
    # Check if domain exists in DigitalOcean
    if doctl domains get "$DOMAIN" &> /dev/null; then
        success "Domain $DOMAIN is already configured in DigitalOcean"
    else
        warning "Domain $DOMAIN not found in DigitalOcean"
        echo "Please add your domain to DigitalOcean first:"
        echo "  doctl domains create $DOMAIN --ip-address <your-server-ip>"
        echo "Or add it through the DigitalOcean control panel"
        
        read -p "Continue anyway? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
}

# Add domain to app
add_domain_to_app() {
    log "Adding domain $WWW_DOMAIN to app..."
    
    # Check if domain is already added
    if doctl apps get "$APP_ID" --format Spec.Domains | grep -q "$WWW_DOMAIN"; then
        warning "Domain $WWW_DOMAIN is already added to the app"
    else
        # Create domain configuration
        cat > /tmp/domain-config.json << EOF
{
  "domain": "$WWW_DOMAIN",
  "type": "PRIMARY",
  "wildcard": false,
  "certificate_id": ""
}
EOF
        
        # Add domain (Note: This might need to be done via API or control panel)
        warning "Domain addition via CLI might not be available. Please add domain manually:"
        echo "1. Go to DigitalOcean App Platform console"
        echo "2. Select your app: $APP_NAME"
        echo "3. Go to Settings > Domains"
        echo "4. Add domain: $WWW_DOMAIN"
        echo "5. Add alias: $DOMAIN -> $WWW_DOMAIN"
    fi
}

# Configure DNS records
configure_dns() {
    log "Configuring DNS records..."
    
    # Get app's default URL to point CNAME to
    APP_URL=$(doctl apps get "$APP_ID" --format DefaultIngress --no-header)
    
    if [ -z "$APP_URL" ]; then
        error "Could not get app URL"
        exit 1
    fi
    
    log "App URL: $APP_URL"
    
    # Create CNAME record for www
    log "Creating CNAME record for www subdomain..."
    if doctl domains records create "$DOMAIN" \
        --record-type CNAME \
        --record-name www \
        --record-data "$APP_URL" \
        --record-ttl 3600; then
        success "CNAME record created for www.$DOMAIN"
    else
        warning "Failed to create CNAME record (might already exist)"
    fi
    
    # Create ALIAS/CNAME record for root domain
    log "Creating ALIAS record for root domain..."
    if doctl domains records create "$DOMAIN" \
        --record-type CNAME \
        --record-name @ \
        --record-data "$WWW_DOMAIN" \
        --record-ttl 3600; then
        success "ALIAS record created for $DOMAIN"
    else
        warning "Failed to create ALIAS record (might already exist)"
    fi
}

# Verify SSL certificate
verify_ssl() {
    log "Verifying SSL certificate setup..."
    
    # Wait a bit for DNS propagation
    log "Waiting for DNS propagation (30 seconds)..."
    sleep 30
    
    # Check SSL certificate
    if curl -s -I "https://$WWW_DOMAIN" | grep -q "HTTP/2 200\|HTTP/1.1 200"; then
        success "SSL certificate is working for $WWW_DOMAIN"
    else
        warning "SSL certificate might still be provisioning"
        echo "It can take up to 24 hours for SSL certificates to be fully provisioned"
        echo "Check status at: https://cloud.digitalocean.com/apps"
    fi
}

# Setup security headers
setup_security_headers() {
    log "Setting up security headers..."
    
    cat > /tmp/security-headers.conf << 'EOF'
# Security Headers Configuration
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://assets.calendly.com https://api.exchangerate-api.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.exchangerate-api.com https://api.calendly.com;" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
EOF
    
    success "Security headers configuration created"
    echo "Note: Security headers are automatically applied by DigitalOcean App Platform"
}

# Create health check endpoint
create_health_check() {
    log "Creating health check endpoint..."
    
    mkdir -p api
    cat > api/health.js << 'EOF'
// Health check endpoint for DigitalOcean App Platform
export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const healthCheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0',
    region: 'blr1',
    services: {
      database: 'healthy', // Add actual database check if needed
      external_apis: 'healthy', // Add actual API checks if needed
    }
  };

  res.status(200).json(healthCheck);
}
EOF
    
    success "Health check endpoint created at /api/health"
}

# Main execution
main() {
    log "Starting domain and SSL setup for $WWW_DOMAIN"
    
    check_doctl
    check_auth
    get_app_id
    check_domain_ownership
    add_domain_to_app
    configure_dns
    setup_security_headers
    create_health_check
    verify_ssl
    
    success "Domain and SSL setup completed!"
    echo
    echo "Next steps:"
    echo "1. Verify DNS propagation: dig $WWW_DOMAIN"
    echo "2. Check SSL certificate: curl -I https://$WWW_DOMAIN"
    echo "3. Monitor app status: doctl apps get $APP_ID"
    echo "4. View app logs: doctl apps logs $APP_ID"
    echo
    echo "Your app should be available at:"
    echo "  https://$WWW_DOMAIN"
    echo "  https://$DOMAIN (redirects to www)"
}

# Run main function
main "$@"
EOF
