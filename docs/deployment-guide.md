# DigitalOcean Deployment Guide

## Zergo OS QSR Food Court Platform - Production Deployment

This guide provides comprehensive instructions for deploying the Zergo OS QSR Food Court Platform to DigitalOcean App Platform with full responsive design, Calendly integration, currency conversion, and Indian market optimizations.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Deployment Process](#deployment-process)
4. [Domain Configuration](#domain-configuration)
5. [Environment Variables](#environment-variables)
6. [Monitoring & Maintenance](#monitoring--maintenance)
7. [Troubleshooting](#troubleshooting)
8. [Rollback Procedures](#rollback-procedures)

## Prerequisites

### Required Tools

- **Node.js 18+**: Runtime environment
- **npm**: Package manager
- **doctl**: DigitalOcean CLI tool
- **Git**: Version control
- **curl**: For testing endpoints

### Installation Commands

```bash
# Install Node.js (macOS)
brew install node

# Install doctl (macOS)
brew install doctl

# Verify installations
node --version  # Should be 18+
npm --version
doctl version
```

### DigitalOcean Account Setup

1. Create a DigitalOcean account at https://cloud.digitalocean.com
2. Generate a Personal Access Token:
   - Go to API → Tokens/Keys
   - Generate New Token
   - Copy the token (you'll need it for authentication)

3. Authenticate doctl:
```bash
doctl auth init
# Paste your token when prompted
```

## Environment Setup

### 1. Clone Repository

```bash
git clone https://github.com/be1500616/zergo-os-qsrfood-court-platform.git
cd zergo-os-qsrfood-court-platform
```

### 2. Install Dependencies

```bash
npm ci --legacy-peer-deps
```

### 3. Environment Variables

Create a `.env.local` file with the following variables:

```bash
# Application Configuration
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://www.usezergo.com
NEXT_PUBLIC_API_URL=https://api.usezergo.com

# Calendly Integration
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-calendly-link

# Currency Conversion (Optional - uses free tier if not provided)
NEXT_PUBLIC_CURRENCY_API_KEY=your_exchangerate_api_key

# Supabase Configuration
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## Deployment Process

### Automated Deployment

The easiest way to deploy is using our automated deployment script:

```bash
# Make sure you're in the project root
cd zergo-os-qsrfood-court-platform

# Run the deployment script
./scripts/deploy.sh

# To see logs after deployment
./scripts/deploy.sh --logs
```

### Manual Deployment Steps

If you prefer manual deployment:

1. **Validate Configuration**
```bash
# Check app.yaml configuration
cat .do/app.yaml

# Validate environment variables
npm run build  # This will fail if required env vars are missing
```

2. **Create App**
```bash
# Create new app
doctl apps create .do/app.yaml

# Or update existing app
doctl apps update <app-id> --spec .do/app.yaml
```

3. **Monitor Deployment**
```bash
# Get app ID
doctl apps list

# Check deployment status
doctl apps get <app-id>

# View logs
doctl apps logs <app-id>
```

## Domain Configuration

### 1. Add Domain to DigitalOcean

```bash
# Add your domain to DigitalOcean DNS
doctl domains create usezergo.com --ip-address <your-server-ip>
```

### 2. Configure DNS Records

Run the domain setup script:

```bash
./scripts/setup-domain.sh
```

Or manually configure:

```bash
# CNAME record for www
doctl domains records create usezergo.com \
  --record-type CNAME \
  --record-name www \
  --record-data <app-url> \
  --record-ttl 3600

# ALIAS record for root domain
doctl domains records create usezergo.com \
  --record-type CNAME \
  --record-name @ \
  --record-data www.usezergo.com \
  --record-ttl 3600
```

### 3. SSL Certificate

SSL certificates are automatically provisioned by DigitalOcean App Platform. It may take up to 24 hours for certificates to be fully active.

## Environment Variables Configuration

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_CALENDLY_URL` | Your Calendly scheduling URL | `https://calendly.com/your-link` |
| `SUPABASE_URL` | Supabase project URL | `https://xxx.supabase.co` |
| `SUPABASE_ANON_KEY` | Supabase anonymous key | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |

### Optional Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_CURRENCY_API_KEY` | ExchangeRate-API key | Uses free tier |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Not required for basic functionality |

### Setting Variables in DigitalOcean

1. Go to your app in the DigitalOcean console
2. Navigate to Settings → Environment Variables
3. Add each variable as a secret (encrypted)
4. Redeploy the app for changes to take effect

## Features Deployed

### ✅ Responsive Design
- Mobile-first CSS improvements
- Touch-friendly navigation (44px+ touch targets)
- Optimized layouts for all screen sizes
- Enhanced mobile performance

### ✅ Calendly Integration
- Seamless booking widget integration
- Responsive design across devices
- Error handling and loading states
- Event tracking and analytics

### ✅ Currency Conversion
- Real-time exchange rates
- INR as primary currency for Indian market
- Fallback mechanisms for API failures
- Local caching for performance

### ✅ Indian Market Optimizations
- Automatic INR currency detection
- Performance optimizations for slower networks
- Indian market-specific content
- Trust indicators and local support messaging

### ✅ Performance Optimizations
- Lazy loading for images and components
- Network-aware loading strategies
- Compressed assets and caching
- CDN optimization

## Monitoring & Maintenance

### Health Checks

The application includes a health check endpoint at `/api/health`:

```bash
# Check application health
curl https://www.usezergo.com/api/health
```

### Monitoring Commands

```bash
# View application logs
doctl apps logs <app-id>

# Check app status
doctl apps get <app-id>

# View app metrics
doctl apps get <app-id> --format Spec.Services[0].InstanceCount,Phase
```

### Automated Monitoring

The app includes built-in alerts for:
- CPU utilization > 80%
- Memory utilization > 85%
- Application errors
- SSL certificate expiration

## Troubleshooting

### Common Issues

#### 1. Build Failures
```bash
# Check build logs
doctl apps logs <app-id> --type build

# Common solutions:
# - Verify Node.js version (18+)
# - Check package.json dependencies
# - Ensure all environment variables are set
```

#### 2. Runtime Errors
```bash
# Check runtime logs
doctl apps logs <app-id> --type run

# Common solutions:
# - Verify environment variables
# - Check external API connectivity
# - Review error messages in logs
```

#### 3. Domain/SSL Issues
```bash
# Check DNS propagation
dig www.usezergo.com

# Check SSL certificate
curl -I https://www.usezergo.com

# Solutions:
# - Wait for DNS propagation (up to 48 hours)
# - Verify CNAME records are correct
# - Check domain ownership in DigitalOcean
```

#### 4. Currency Conversion Issues
```bash
# Test currency API
curl "https://api.exchangerate-api.com/v4/latest/USD"

# Solutions:
# - Check API rate limits
# - Verify network connectivity
# - Review fallback mechanisms
```

### Debug Mode

Enable debug logging by setting:
```bash
NODE_ENV=development
DEBUG=true
```

## Rollback Procedures

### Quick Rollback

```bash
# List recent deployments
doctl apps list-deployments <app-id>

# Rollback to previous deployment
doctl apps create-deployment <app-id> --force-rebuild
```

### Emergency Procedures

1. **Immediate Issues**: Use DigitalOcean console to quickly rollback
2. **Database Issues**: Restore from Supabase backup
3. **Domain Issues**: Update DNS records to point to backup server

### Backup Strategy

- **Code**: Git repository with tagged releases
- **Database**: Supabase automatic backups
- **Configuration**: Version-controlled app.yaml
- **Environment Variables**: Documented in secure location

## Performance Benchmarks

### Expected Performance Metrics

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

### Indian Market Optimizations

- **Network Adaptation**: Automatic quality adjustment
- **Currency Loading**: < 500ms for INR conversion
- **Touch Targets**: All interactive elements ≥ 44px
- **Mobile Performance**: Optimized for 3G networks

## Support & Maintenance

### Regular Maintenance Tasks

1. **Weekly**: Review application logs and performance metrics
2. **Monthly**: Update dependencies and security patches
3. **Quarterly**: Review and update environment variables
4. **Annually**: Renew domain and review hosting costs

### Contact Information

- **Technical Support**: [Your support email]
- **Emergency Contact**: [Emergency contact]
- **Documentation**: This guide and inline code comments

---

## Quick Reference Commands

```bash
# Deploy application
./scripts/deploy.sh

# Setup domain
./scripts/setup-domain.sh

# View logs
doctl apps logs <app-id>

# Check status
doctl apps get <app-id>

# Update app
doctl apps update <app-id> --spec .do/app.yaml
```

For additional help, refer to the [DigitalOcean App Platform documentation](https://docs.digitalocean.com/products/app-platform/).
