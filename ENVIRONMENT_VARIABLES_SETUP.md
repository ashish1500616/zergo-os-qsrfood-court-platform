# Production Environment Variables Setup Guide

## Overview

This guide provides step-by-step instructions for configuring environment variables in the DigitalOcean App Platform console for the Zergo OS QSR Food Court Platform.

## Required Environment Variables

### Critical Variables (Must Be Set)

1. **NEXT_PUBLIC_CALENDLY_URL**
   - **Type**: Public (not encrypted)
   - **Value**: Your actual Calendly scheduling URL
   - **Example**: `https://calendly.com/your-actual-calendly-link`
   - **Current Placeholder**: `https://calendly.com/zergo-demo`

2. **SUPABASE_URL**
   - **Type**: Secret (encrypted)
   - **Value**: Your Supabase project URL
   - **Example**: `https://your-project-id.supabase.co`
   - **Current Placeholder**: `https://demo.supabase.co`

3. **SUPABASE_ANON_KEY**
   - **Type**: Secret (encrypted)
   - **Value**: Your Supabase anonymous key
   - **Example**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your_actual_key`
   - **Current Placeholder**: Demo key

### Optional Variables (Recommended)

4. **NEXT_PUBLIC_CURRENCY_API_KEY**
   - **Type**: Secret (encrypted)
   - **Value**: ExchangeRate-API key for currency conversion
   - **Sign up**: https://exchangerate-api.com/
   - **Free tier**: 1,500 requests/month

5. **SUPABASE_SERVICE_ROLE_KEY**
   - **Type**: Secret (encrypted)
   - **Value**: Supabase service role key for server-side operations
   - **Usage**: Advanced database operations

## Step-by-Step Configuration

### Step 1: Access DigitalOcean Console

1. Go to https://cloud.digitalocean.com/apps
2. Log in to your DigitalOcean account
3. Find and select your app: `zergo-os-qsr-platform`

### Step 2: Navigate to Environment Variables

1. In your app dashboard, click on **Settings** tab
2. Click on **Environment Variables** in the left sidebar
3. You'll see the current environment variables

### Step 3: Update Required Variables

For each required variable:

1. **Find the variable** in the list (they're already defined in app.yaml)
2. **Click Edit** next to the variable
3. **Update the value** with your actual credentials
4. **Ensure encryption** is enabled for secret variables
5. **Save** the changes

### Step 4: Add Optional Variables (if needed)

If you want to add optional variables:

1. Click **Add Variable**
2. Enter the variable name
3. Enter the value
4. Select **Encrypted** for secret values
5. Click **Save**

### Step 5: Redeploy Application

After updating environment variables:

1. Click **Actions** dropdown
2. Select **Force Rebuild and Deploy**
3. Wait for deployment to complete (5-10 minutes)

## Environment Variable Security Guidelines

### Public vs Secret Variables

**Public Variables** (not encrypted):
- `NEXT_PUBLIC_*` variables are exposed to the browser
- Only use for non-sensitive configuration
- Examples: API URLs, feature flags, public keys

**Secret Variables** (encrypted):
- Stored securely and only accessible to your application
- Use for sensitive data like API keys, database credentials
- Examples: Database passwords, private API keys

### Best Practices

1. **Never commit secrets** to version control
2. **Use strong, unique values** for production
3. **Rotate secrets regularly** (every 90 days recommended)
4. **Use least privilege principle** for database keys
5. **Monitor usage** of API keys and set up alerts

## Obtaining Required Credentials

### Supabase Setup

1. **Create Supabase Project**:
   - Go to https://supabase.com
   - Create a new project
   - Note your project URL and keys

2. **Get Credentials**:
   - Go to Settings > API in your Supabase dashboard
   - Copy the Project URL (`SUPABASE_URL`)
   - Copy the anon/public key (`SUPABASE_ANON_KEY`)
   - Copy the service_role key (`SUPABASE_SERVICE_ROLE_KEY`)

### Calendly Setup

1. **Calendly Account**:
   - Log in to your Calendly account
   - Go to your event type settings
   - Copy your scheduling URL

2. **Integration URL**:
   - Format: `https://calendly.com/your-username/event-name`
   - Test the URL to ensure it works

### Currency API Setup (Optional)

1. **ExchangeRate-API**:
   - Sign up at https://exchangerate-api.com/
   - Get your free API key (1,500 requests/month)
   - Upgrade if you need more requests

## Verification Steps

### After Setting Environment Variables

1. **Check Deployment Status**:
   ```bash
   doctl apps get <app-id>
   ```

2. **Test Health Endpoint**:
   ```bash
   curl https://your-app-url.ondigitalocean.app/api/health
   ```

3. **Verify Environment Loading**:
   - Health endpoint should show environment status
   - Check for any "unknown" service statuses

4. **Test Application Features**:
   - Calendly integration should work
   - Currency conversion (if enabled)
   - Database connections (if using Supabase)

## Troubleshooting

### Common Issues

1. **App Won't Start**:
   - Check build logs: `doctl apps logs <app-id> --type build`
   - Verify all required variables are set
   - Ensure no placeholder values remain

2. **Health Check Failures**:
   - Check if environment variables are properly loaded
   - Verify API keys are valid and not expired
   - Test database connectivity

3. **Feature Not Working**:
   - Check application logs: `doctl apps logs <app-id> --type run`
   - Verify specific service credentials
   - Test API endpoints individually

### Getting Help

- **DigitalOcean Support**: Available through console
- **Supabase Documentation**: https://supabase.com/docs
- **Calendly API Docs**: https://developer.calendly.com/
- **Application Logs**: Use `doctl apps logs <app-id>` for debugging

## Security Checklist

- [ ] All secret variables are encrypted
- [ ] No placeholder values in production
- [ ] API keys are from production services
- [ ] Database credentials are secure
- [ ] Regular credential rotation scheduled
- [ ] Monitoring and alerts configured
- [ ] Backup access credentials stored securely

## Next Steps

After configuring environment variables:

1. **Verify deployment** is successful and healthy
2. **Test all application features** in production
3. **Configure custom domain** (see domain setup guide)
4. **Set up monitoring and alerts**
5. **Plan regular maintenance and updates**

The application should be fully functional once all environment variables are properly configured.
