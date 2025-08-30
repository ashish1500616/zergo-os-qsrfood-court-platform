#!/bin/bash

# Pre-Deployment Testing Script
# Comprehensive testing before production deployment

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test results
TESTS_PASSED=0
TESTS_FAILED=0
TESTS_WARNINGS=0

# Logging functions
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"
}

success() {
    echo -e "${GREEN}[SUCCESS] $1${NC}"
    ((TESTS_PASSED++))
}

warning() {
    echo -e "${YELLOW}[WARNING] $1${NC}"
    ((TESTS_WARNINGS++))
}

error() {
    echo -e "${RED}[ERROR] $1${NC}"
    ((TESTS_FAILED++))
}

# Test 1: Environment Variables
test_environment_variables() {
    log "Testing environment variables..."
    
    if [ ! -f ".env.local" ]; then
        error "Missing .env.local file"
        return 1
    fi
    
    # Check required variables
    REQUIRED_VARS=("NEXT_PUBLIC_CALENDLY_URL" "SUPABASE_URL" "SUPABASE_ANON_KEY")
    
    for var in "${REQUIRED_VARS[@]}"; do
        if grep -q "^$var=" .env.local && ! grep -q "^$var=your_" .env.local; then
            success "Environment variable $var is configured"
        else
            error "Environment variable $var is missing or has placeholder value"
        fi
    done
}

# Test 2: Dependencies
test_dependencies() {
    log "Testing dependencies..."
    
    if npm ci --legacy-peer-deps > /dev/null 2>&1; then
        success "Dependencies installed successfully"
    else
        error "Failed to install dependencies"
        return 1
    fi
    
    # Check for react-calendly
    if npm list react-calendly > /dev/null 2>&1; then
        success "react-calendly package is installed"
    else
        error "react-calendly package is missing"
    fi
}

# Test 3: Build Process
test_build_process() {
    log "Testing build process..."
    
    if npm run build > /dev/null 2>&1; then
        success "Build completed successfully"
        
        # Check if build artifacts exist
        if [ -d ".next" ]; then
            success "Build artifacts generated"
        else
            error "Build artifacts missing"
        fi
    else
        error "Build failed"
        return 1
    fi
}

# Test 4: TypeScript Compilation
test_typescript() {
    log "Testing TypeScript compilation..."
    
    if npx tsc --noEmit > /dev/null 2>&1; then
        success "TypeScript compilation successful"
    else
        warning "TypeScript compilation has issues (check manually)"
    fi
}

# Test 5: Responsive Design Components
test_responsive_components() {
    log "Testing responsive design components..."
    
    # Check if responsive utilities exist
    if [ -f "src/lib/responsive-testing.ts" ]; then
        success "Responsive testing utilities found"
    else
        error "Responsive testing utilities missing"
    fi
    
    # Check button component improvements
    if grep -q "h-11" src/components/ui/button.tsx; then
        success "Button component has improved touch targets"
    else
        warning "Button component may not have optimal touch targets"
    fi
}

# Test 6: Currency Conversion
test_currency_conversion() {
    log "Testing currency conversion functionality..."
    
    # Check if currency utilities exist
    if [ -f "src/lib/currency.ts" ]; then
        success "Currency conversion utilities found"
    else
        error "Currency conversion utilities missing"
    fi
    
    # Check if currency context exists
    if [ -f "src/contexts/CurrencyContext.tsx" ]; then
        success "Currency context found"
    else
        error "Currency context missing"
    fi
    
    # Check if currency converter component exists
    if [ -f "src/components/CurrencyConverter.tsx" ]; then
        success "Currency converter component found"
    else
        error "Currency converter component missing"
    fi
}

# Test 7: Calendly Integration
test_calendly_integration() {
    log "Testing Calendly integration..."
    
    # Check if Calendly component exists
    if [ -f "src/components/CalendlyIntegration.tsx" ]; then
        success "Calendly integration component found"
    else
        error "Calendly integration component missing"
    fi
    
    # Check if react-calendly is properly imported
    if grep -q "react-calendly" src/components/CalendlyIntegration.tsx; then
        success "Calendly integration properly configured"
    else
        error "Calendly integration not properly configured"
    fi
}

# Test 8: Indian Market Optimizations
test_indian_optimizations() {
    log "Testing Indian market optimizations..."
    
    # Check if optimization utilities exist
    if [ -f "src/lib/indian-market-optimizations.ts" ]; then
        success "Indian market optimization utilities found"
    else
        error "Indian market optimization utilities missing"
    fi
    
    # Check if performance optimizations exist
    if [ -f "src/lib/performance-optimizations.ts" ]; then
        success "Performance optimization utilities found"
    else
        error "Performance optimization utilities missing"
    fi
    
    # Check if Indian content exists
    if [ -f "src/lib/indian-market-content.ts" ]; then
        success "Indian market content found"
    else
        error "Indian market content missing"
    fi
}

# Test 9: Deployment Configuration
test_deployment_config() {
    log "Testing deployment configuration..."
    
    # Check DigitalOcean app spec
    if [ -f ".do/app.yaml" ]; then
        success "DigitalOcean app specification found"
        
        # Validate YAML syntax
        if command -v yamllint > /dev/null 2>&1; then
            if yamllint .do/app.yaml > /dev/null 2>&1; then
                success "App specification YAML is valid"
            else
                warning "App specification YAML has formatting issues"
            fi
        else
            warning "yamllint not available - skipping YAML validation"
        fi
    else
        error "DigitalOcean app specification missing"
    fi
    
    # Check deployment scripts
    if [ -f "scripts/deploy.sh" ] && [ -x "scripts/deploy.sh" ]; then
        success "Deployment script found and executable"
    else
        error "Deployment script missing or not executable"
    fi
    
    # Check domain setup script
    if [ -f "scripts/setup-domain.sh" ] && [ -x "scripts/setup-domain.sh" ]; then
        success "Domain setup script found and executable"
    else
        error "Domain setup script missing or not executable"
    fi
}

# Test 10: Documentation
test_documentation() {
    log "Testing documentation..."
    
    # Check deployment guide
    if [ -f "docs/deployment-guide.md" ]; then
        success "Deployment guide found"
    else
        warning "Deployment guide missing"
    fi
    
    # Check responsive audit
    if [ -f "docs/responsive-audit.md" ]; then
        success "Responsive design audit found"
    else
        warning "Responsive design audit missing"
    fi
    
    # Check environment variables template
    if [ -f ".env.example" ]; then
        success "Environment variables template found"
    else
        error "Environment variables template missing"
    fi
}

# Test 11: Security Checks
test_security() {
    log "Testing security configuration..."
    
    # Check for exposed secrets
    if grep -r "sk_live\|pk_live\|secret_key" src/ --exclude-dir=node_modules 2>/dev/null; then
        error "Potential exposed secrets found in source code"
    else
        success "No exposed secrets found in source code"
    fi
    
    # Check .gitignore
    if grep -q ".env.local" .gitignore; then
        success ".env.local is properly ignored"
    else
        warning ".env.local should be added to .gitignore"
    fi
}

# Test 12: Performance Checks
test_performance() {
    log "Testing performance optimizations..."
    
    # Check if Next.js config has optimizations
    if [ -f "next.config.js" ] || [ -f "next.config.mjs" ]; then
        success "Next.js configuration found"
    else
        warning "Next.js configuration missing"
    fi
    
    # Check for image optimization
    if grep -q "next/image" src/app/page.tsx; then
        success "Next.js Image component is being used"
    else
        warning "Consider using Next.js Image component for optimization"
    fi
}

# Generate test report
generate_report() {
    echo
    echo "=================================="
    echo "PRE-DEPLOYMENT TEST REPORT"
    echo "=================================="
    echo "Tests Passed: $TESTS_PASSED"
    echo "Tests Failed: $TESTS_FAILED"
    echo "Warnings: $TESTS_WARNINGS"
    echo "Total Tests: $((TESTS_PASSED + TESTS_FAILED + TESTS_WARNINGS))"
    echo
    
    if [ $TESTS_FAILED -eq 0 ]; then
        success "All critical tests passed! Ready for deployment."
        echo
        echo "Next steps:"
        echo "1. Run: ./scripts/setup-env-vars.sh"
        echo "2. Run: ./scripts/deploy.sh"
        echo "3. Run: ./scripts/setup-domain.sh"
        return 0
    else
        error "$TESTS_FAILED critical tests failed. Please fix issues before deployment."
        echo
        echo "Fix the failed tests and run this script again."
        return 1
    fi
}

# Main function
main() {
    log "Starting pre-deployment testing..."
    echo
    
    test_environment_variables
    test_dependencies
    test_build_process
    test_typescript
    test_responsive_components
    test_currency_conversion
    test_calendly_integration
    test_indian_optimizations
    test_deployment_config
    test_documentation
    test_security
    test_performance
    
    generate_report
}

# Handle script arguments
case "${1:-}" in
    --help|-h)
        echo "Usage: $0 [--help]"
        echo
        echo "This script runs comprehensive pre-deployment tests."
        echo "All tests must pass before deploying to production."
        echo
        echo "Options:"
        echo "  --help    Show this help message"
        exit 0
        ;;
    *)
        main "$@"
        ;;
esac
