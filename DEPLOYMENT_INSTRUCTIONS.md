# Zergo OS QSR Food Court Platform - Deployment Instructions

## Prerequisites Completed ✅

The following setup has been completed and is ready for deployment:

1. **✅ Health Check API Endpoint**: Created `/api/health` endpoint for DigitalOcean monitoring
2. **✅ Dependencies Installed**: All npm packages installed with `npm ci --legacy-peer-deps`
3. **✅ Environment Configuration**: Local `.env.local` configured for development
4. **✅ DigitalOcean CLI**: `doctl` installed and ready for authentication
5. **✅ Deployment Configuration**: `.do/app.yaml` validated and optimized for deployment
6. **✅ Pre-deployment Tests**: All validation tests passed successfully

## Required User Actions for Deployment

### Step 1: DigitalOcean Authentication

You need to authenticate with your DigitalOcean account:

```bash
# Get your API token from DigitalOcean Dashboard > API > Personal Access Tokens
doctl auth init
# Enter your API token when prompted
```

### Step 2: Update Environment Variables for Production

Before deployment, update the production environment variables in DigitalOcean:

**Required Variables (must be set in DigitalOcean console):**
- `NEXT_PUBLIC_CALENDLY_URL`: Your actual Calendly scheduling URL
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_ANON_KEY`: Your Supabase anonymous key

**Optional Variables:**
- `NEXT_PUBLIC_CURRENCY_API_KEY`: ExchangeRate-API key for currency conversion
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key for server-side operations

### Step 3: Execute Deployment

Run the automated deployment script:

```bash
# Make the script executable and run deployment
chmod +x scripts/deploy.sh
./scripts/deploy.sh

# To view logs after deployment
./scripts/deploy.sh --logs
```

## Deployment Process Overview

The deployment script will:

1. **Validate Prerequisites**: Check doctl installation and authentication
2. **Environment Validation**: Verify required environment variables
3. **Run Tests**: Execute any available tests
4. **Build Validation**: Test local build process
5. **Deploy to DigitalOcean**: Create or update the app on App Platform
6. **Monitor Deployment**: Wait for deployment completion (up to 15 minutes)
7. **Post-deployment Checks**: Verify health endpoint and main page accessibility

## Expected Deployment Configuration

**Application Details:**
- **Name**: zergo-os-qsr-platform
- **Region**: blr1 (Bangalore, India)
- **Runtime**: Node.js with Next.js 15.5.2
- **Instance Size**: basic-xxs (can be scaled up)
- **Auto-scaling**: 1-3 instances based on CPU usage (70% threshold)

**Health Monitoring:**
- **Health Check**: `/api/health` endpoint
- **Monitoring**: CPU >80% and Memory >85% alerts configured
- **SSL**: Automatic certificate provisioning for custom domains

**Custom Domains (Pre-configured):**
- Primary: `www.usezergo.com`
- Alias: `usezergo.com` (redirects to www)

## Post-Deployment Steps

### 1. Configure Environment Variables in DigitalOcean Console

After deployment, set production environment variables:

1. Go to https://cloud.digitalocean.com/apps
2. Select your app: `zergo-os-qsr-platform`
3. Go to Settings > Environment Variables
4. Add the required variables as encrypted secrets
5. Redeploy the app

### 2. Domain Configuration

The DNS configuration for custom domains:

```bash
# Run the domain setup script (after deployment)
./scripts/setup-domain.sh
```

**Manual DNS Configuration:**
- Point `usezergo.com` A record to DigitalOcean App Platform IP
- Point `www.usezergo.com` CNAME to your app's DigitalOcean URL
- SSL certificates will be automatically provisioned (up to 24 hours)

### 3. Verify Deployment

Test all functionality:

```bash
# Check health endpoint
curl https://your-app-url.ondigitalocean.app/api/health

# Check main application
curl https://your-app-url.ondigitalocean.app

# Check custom domain (after DNS configuration)
curl https://www.usezergo.com
```

## Monitoring and Management

**Useful Commands:**
```bash
# View application logs
doctl apps logs <app-id>

# Check app status
doctl apps get <app-id>

# Update app configuration
doctl apps update <app-id> --spec .do/app.yaml

# List all apps
doctl apps list
```

**DigitalOcean Console:**
- Monitor performance metrics
- View deployment logs
- Manage environment variables
- Configure custom domains
- Set up alerts and notifications

## Troubleshooting

**Common Issues:**

1. **Build Failures**: Check build logs with `doctl apps logs <app-id> --type build`
2. **Environment Variables**: Ensure all required variables are set in DigitalOcean console
3. **Health Check Failures**: Verify `/api/health` endpoint is accessible
4. **Domain Issues**: DNS propagation can take up to 48 hours

**Support Resources:**
- DigitalOcean App Platform Documentation
- Next.js Deployment Guide
- Project deployment scripts in `/scripts/` directory

## Security Considerations

- All sensitive environment variables are configured as encrypted secrets
- SSL/TLS certificates are automatically managed
- Health checks ensure application availability
- Auto-scaling handles traffic spikes
- Regular security updates through automated deployments

## Success Criteria

✅ **Local Development**: Application runs successfully on localhost:3000
✅ **Build Process**: Next.js build completes without errors
✅ **Health Check**: `/api/health` endpoint returns proper status
✅ **DigitalOcean Deployment**: App deploys and shows "ACTIVE" status
✅ **Production Access**: Application accessible via DigitalOcean URL
✅ **Custom Domain**: www.usezergo.com resolves to the application
✅ **SSL Certificate**: HTTPS works correctly with valid certificates
✅ **Functionality**: All features work identically to local development

The deployment is ready to execute once you complete the authentication and environment variable configuration steps above.
