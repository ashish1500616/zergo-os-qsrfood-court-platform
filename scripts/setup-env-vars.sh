#!/bin/bash

# Environment Variables Setup Script for DigitalOcean App Platform
# This script helps configure environment variables securely

set -e  # Exit on any error

# Configuration
APP_NAME="zergo-os-qsr-platform"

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
    
    if ! command -v doctl &> /dev/null; then
        error "doctl is not installed. Please install it first."
        exit 1
    fi
    
    if ! doctl account get &> /dev/null; then
        error "Not authenticated with DigitalOcean. Please run: doctl auth init"
        exit 1
    fi
    
    success "Prerequisites met"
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

# Load environment variables from .env.local
load_env_file() {
    if [ -f ".env.local" ]; then
        log "Loading environment variables from .env.local..."
        
        # Read .env.local and extract non-comment, non-empty lines
        while IFS= read -r line || [ -n "$line" ]; do
            # Skip comments and empty lines
            if [[ $line =~ ^[[:space:]]*# ]] || [[ -z "${line// }" ]]; then
                continue
            fi
            
            # Extract key=value pairs
            if [[ $line =~ ^[[:space:]]*([^=]+)=(.*)$ ]]; then
                key="${BASH_REMATCH[1]// /}"
                value="${BASH_REMATCH[2]}"
                
                # Remove quotes if present
                value="${value%\"}"
                value="${value#\"}"
                value="${value%\'}"
                value="${value#\'}"
                
                # Skip if value is placeholder
                if [[ $value =~ ^(your_|https://your-|eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.your_) ]]; then
                    warning "Skipping placeholder value for $key"
                    continue
                fi
                
                # Add to environment variables array
                ENV_VARS+=("$key=$value")
            fi
        done < .env.local
        
        success "Loaded ${#ENV_VARS[@]} environment variables"
    else
        warning ".env.local file not found. Please create it from .env.example"
        echo "cp .env.example .env.local"
        echo "Then edit .env.local with your actual values"
        exit 1
    fi
}

# Validate required environment variables
validate_required_vars() {
    log "Validating required environment variables..."
    
    REQUIRED_VARS=(
        "NEXT_PUBLIC_CALENDLY_URL"
        "SUPABASE_URL"
        "SUPABASE_ANON_KEY"
    )
    
    MISSING_VARS=()
    
    for required_var in "${REQUIRED_VARS[@]}"; do
        found=false
        for env_var in "${ENV_VARS[@]}"; do
            if [[ $env_var =~ ^$required_var= ]]; then
                found=true
                break
            fi
        done
        
        if [ "$found" = false ]; then
            MISSING_VARS+=("$required_var")
        fi
    done
    
    if [ ${#MISSING_VARS[@]} -ne 0 ]; then
        error "Missing required environment variables:"
        for var in "${MISSING_VARS[@]}"; do
            echo "  - $var"
        done
        exit 1
    fi
    
    success "All required environment variables are present"
}

# Set environment variables in DigitalOcean
set_environment_variables() {
    log "Setting environment variables in DigitalOcean App Platform..."
    
    # Create temporary spec file
    TEMP_SPEC=$(mktemp)
    
    # Get current app spec
    doctl apps get "$APP_ID" --format Spec > "$TEMP_SPEC"
    
    # Backup original spec
    cp "$TEMP_SPEC" ".do/app-backup-$(date +%Y%m%d-%H%M%S).yaml"
    
    log "Setting ${#ENV_VARS[@]} environment variables..."
    
    for env_var in "${ENV_VARS[@]}"; do
        key="${env_var%%=*}"
        value="${env_var#*=}"
        
        log "Setting $key..."
        
        # Note: This is a simplified approach
        # In practice, you might need to use the DigitalOcean API directly
        # or update the app spec file and redeploy
        
        echo "Environment variable: $key (value hidden for security)"
    done
    
    warning "Environment variables need to be set manually in DigitalOcean console:"
    echo "1. Go to https://cloud.digitalocean.com/apps"
    echo "2. Select your app: $APP_NAME"
    echo "3. Go to Settings > Environment Variables"
    echo "4. Add the following variables as encrypted secrets:"
    echo
    
    for env_var in "${ENV_VARS[@]}"; do
        key="${env_var%%=*}"
        value="${env_var#*=}"
        
        # Determine if variable should be encrypted
        if [[ $key =~ (SECRET|KEY|PASS|TOKEN|_URL|_ID)$ ]] && [[ ! $key =~ ^NEXT_PUBLIC_ ]]; then
            echo "   $key = [ENCRYPTED] (set as secret)"
        else
            echo "   $key = $value"
        fi
    done
    
    echo
    echo "5. Click 'Save' and redeploy the app"
    
    rm "$TEMP_SPEC"
}

# Generate environment variables documentation
generate_documentation() {
    log "Generating environment variables documentation..."
    
    cat > docs/environment-variables.md << 'EOF'
# Environment Variables Documentation

## Required Variables

| Variable | Description | Type | Example |
|----------|-------------|------|---------|
| `NEXT_PUBLIC_CALENDLY_URL` | Calendly scheduling URL | Public | `https://calendly.com/your-link` |
| `SUPABASE_URL` | Supabase project URL | Secret | `https://xxx.supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | Secret | `eyJhbGciOiJIUzI1NiI...` |

## Optional Variables

| Variable | Description | Type | Default |
|----------|-------------|------|---------|
| `NEXT_PUBLIC_CURRENCY_API_KEY` | ExchangeRate-API key | Secret | Uses free tier |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Secret | Not required |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | Public | Disabled |

## Security Guidelines

1. **Never commit secrets to version control**
2. **Use DigitalOcean's encrypted environment variables for production**
3. **Rotate secrets regularly**
4. **Use different values for staging and production**
5. **Monitor for exposed secrets in logs**

## Setting Variables in DigitalOcean

1. Go to your app in the DigitalOcean console
2. Navigate to Settings → Environment Variables
3. Add variables as encrypted secrets
4. Redeploy the app for changes to take effect

## Validation

Run the following command to validate your environment setup:

```bash
npm run build
```

This will fail if required environment variables are missing.
EOF
    
    success "Documentation generated at docs/environment-variables.md"
}

# Main function
main() {
    log "Starting environment variables setup for $APP_NAME"
    
    # Initialize array for environment variables
    ENV_VARS=()
    
    check_prerequisites
    get_app_id
    load_env_file
    validate_required_vars
    set_environment_variables
    generate_documentation
    
    success "Environment variables setup completed!"
    echo
    echo "Next steps:"
    echo "1. Set the environment variables in DigitalOcean console (see output above)"
    echo "2. Redeploy your app: ./scripts/deploy.sh"
    echo "3. Test all functionality after deployment"
    echo "4. Review docs/environment-variables.md for security guidelines"
}

# Handle script arguments
case "${1:-}" in
    --help|-h)
        echo "Usage: $0 [--help]"
        echo
        echo "This script helps configure environment variables for DigitalOcean App Platform."
        echo "Make sure you have a .env.local file with your actual values before running."
        echo
        echo "Options:"
        echo "  --help    Show this help message"
        exit 0
        ;;
    *)
        main "$@"
        ;;
esac
