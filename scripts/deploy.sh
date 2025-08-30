#!/bin/bash

# DigitalOcean App Platform Deployment Script
# Automated deployment script for Zergo OS QSR Food Court Platform

set -e  # Exit on any error

# Configuration
APP_NAME="zergo-os-qsr-platform"
REPO_URL="https://github.com/be1500616/zergo-os-qsrfood-court-platform.git"
BRANCH="main"
REGION="blr1"  # Bangalore region for Indian market

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging functions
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

# Check prerequisites
check_prerequisites() {
    log "Checking prerequisites..."
    
    # Check if doctl is installed
    if ! command -v doctl &> /dev/null; then
        error "doctl is not installed. Please install it first:"
        echo "  brew install doctl  # On macOS"
        echo "  Or download from: https://github.com/digitalocean/doctl/releases"
        exit 1
    fi
    
    # Check if authenticated
    if ! doctl account get &> /dev/null; then
        error "Not authenticated with DigitalOcean. Please run:"
        echo "  doctl auth init"
        exit 1
    fi
    
    # Check if Node.js is installed
    if ! command -v node &> /dev/null; then
        error "Node.js is not installed. Please install Node.js 18+ first."
        exit 1
    fi
    
    # Check Node.js version
    NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        error "Node.js version 18+ is required. Current version: $(node --version)"
        exit 1
    fi
    
    success "All prerequisites met"
}

# Validate environment variables
validate_env_vars() {
    log "Validating environment variables..."
    
    REQUIRED_VARS=(
        "NEXT_PUBLIC_CALENDLY_URL"
        "SUPABASE_URL"
        "SUPABASE_ANON_KEY"
    )
    
    MISSING_VARS=()
    
    for var in "${REQUIRED_VARS[@]}"; do
        if [ -z "${!var}" ]; then
            MISSING_VARS+=("$var")
        fi
    done
    
    if [ ${#MISSING_VARS[@]} -ne 0 ]; then
        error "Missing required environment variables:"
        for var in "${MISSING_VARS[@]}"; do
            echo "  - $var"
        done
        echo
        echo "Please set these variables in your .env file or export them:"
        for var in "${MISSING_VARS[@]}"; do
            echo "  export $var=\"your_value_here\""
        done
        exit 1
    fi
    
    success "Environment variables validated"
}

# Run tests
run_tests() {
    log "Running tests..."
    
    if [ -f "package.json" ] && grep -q '"test"' package.json; then
        if npm test; then
            success "All tests passed"
        else
            error "Tests failed. Please fix failing tests before deployment."
            exit 1
        fi
    else
        warning "No tests found. Consider adding tests for better reliability."
    fi
}

# Build application locally (for validation)
build_application() {
    log "Building application locally for validation..."
    
    # Install dependencies
    log "Installing dependencies..."
    npm ci --legacy-peer-deps
    
    # Run build
    log "Building Next.js application..."
    if npm run build; then
        success "Local build successful"
    else
        error "Local build failed. Please fix build errors before deployment."
        exit 1
    fi
    
    # Clean up build artifacts (they'll be rebuilt on DigitalOcean)
    rm -rf .next
    success "Build validation completed"
}

# Check if app exists
check_app_exists() {
    log "Checking if app exists..."
    
    APP_ID=$(doctl apps list --format ID,Spec.Name --no-header | grep "$APP_NAME" | awk '{print $1}')
    
    if [ -z "$APP_ID" ]; then
        log "App does not exist. Will create new app."
        return 1
    else
        log "Found existing app with ID: $APP_ID"
        return 0
    fi
}

# Create new app
create_app() {
    log "Creating new app on DigitalOcean App Platform..."
    
    if doctl apps create .do/app.yaml; then
        success "App created successfully"
        
        # Get the new app ID
        sleep 5  # Wait for app to be created
        APP_ID=$(doctl apps list --format ID,Spec.Name --no-header | grep "$APP_NAME" | awk '{print $1}')
        log "New app ID: $APP_ID"
    else
        error "Failed to create app"
        exit 1
    fi
}

# Update existing app
update_app() {
    log "Updating existing app..."
    
    if doctl apps update "$APP_ID" --spec .do/app.yaml; then
        success "App updated successfully"
    else
        error "Failed to update app"
        exit 1
    fi
}

# Deploy app
deploy_app() {
    log "Deploying app..."
    
    if check_app_exists; then
        update_app
    else
        create_app
    fi
    
    # Wait for deployment to complete
    log "Waiting for deployment to complete..."
    
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        local status=$(doctl apps get "$APP_ID" --format Phase --no-header)
        
        case $status in
            "ACTIVE")
                success "Deployment completed successfully!"
                break
                ;;
            "BUILDING"|"DEPLOYING")
                log "Deployment in progress... (attempt $attempt/$max_attempts)"
                sleep 30
                ;;
            "ERROR"|"FAILED")
                error "Deployment failed!"
                doctl apps logs "$APP_ID" --type build
                exit 1
                ;;
            *)
                log "Deployment status: $status (attempt $attempt/$max_attempts)"
                sleep 30
                ;;
        esac
        
        ((attempt++))
    done
    
    if [ $attempt -gt $max_attempts ]; then
        error "Deployment timed out after $((max_attempts * 30)) seconds"
        exit 1
    fi
}

# Get app info
get_app_info() {
    log "Getting app information..."
    
    local app_url=$(doctl apps get "$APP_ID" --format DefaultIngress --no-header)
    local app_status=$(doctl apps get "$APP_ID" --format Phase --no-header)
    
    echo
    success "Deployment Information:"
    echo "  App Name: $APP_NAME"
    echo "  App ID: $APP_ID"
    echo "  Status: $app_status"
    echo "  URL: https://$app_url"
    echo "  Region: $REGION"
    echo
    echo "Custom Domain URLs (if configured):"
    echo "  https://www.usezergo.com"
    echo "  https://usezergo.com"
    echo
}

# Run post-deployment checks
post_deployment_checks() {
    log "Running post-deployment checks..."
    
    local app_url=$(doctl apps get "$APP_ID" --format DefaultIngress --no-header)
    
    # Health check
    log "Checking health endpoint..."
    if curl -s -f "https://$app_url/api/health" > /dev/null; then
        success "Health check passed"
    else
        warning "Health check failed - app might still be starting up"
    fi
    
    # Check main page
    log "Checking main page..."
    if curl -s -f "https://$app_url" > /dev/null; then
        success "Main page is accessible"
    else
        warning "Main page check failed"
    fi
    
    # Check if custom domain is working (if configured)
    if curl -s -f "https://www.usezergo.com" > /dev/null 2>&1; then
        success "Custom domain is working"
    else
        warning "Custom domain not yet configured or still propagating"
    fi
}

# Show logs
show_logs() {
    if [ "$1" = "--logs" ]; then
        log "Showing recent application logs..."
        doctl apps logs "$APP_ID" --type run --follow=false
    fi
}

# Main deployment function
main() {
    log "Starting deployment of $APP_NAME to DigitalOcean App Platform"
    
    check_prerequisites
    validate_env_vars
    run_tests
    build_application
    deploy_app
    get_app_info
    post_deployment_checks
    
    success "Deployment completed successfully!"
    echo
    echo "Next steps:"
    echo "1. Configure custom domain: ./scripts/setup-domain.sh"
    echo "2. Set up monitoring: ./scripts/setup-monitoring.sh"
    echo "3. Configure environment variables in DigitalOcean console"
    echo "4. Test all functionality on the deployed app"
    echo
    echo "Useful commands:"
    echo "  View logs: doctl apps logs $APP_ID"
    echo "  App status: doctl apps get $APP_ID"
    echo "  Update app: doctl apps update $APP_ID --spec .do/app.yaml"
    echo
    
    show_logs "$@"
}

# Handle script arguments
case "${1:-}" in
    --help|-h)
        echo "Usage: $0 [--logs] [--help]"
        echo
        echo "Options:"
        echo "  --logs    Show application logs after deployment"
        echo "  --help    Show this help message"
        exit 0
        ;;
    *)
        main "$@"
        ;;
esac
