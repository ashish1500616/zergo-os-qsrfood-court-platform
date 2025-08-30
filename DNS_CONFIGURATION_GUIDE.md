# DNS Configuration Guide for Custom Domain

## Overview

This guide provides step-by-step instructions for configuring DNS records to point your custom domain (`usezergo.com` and `www.usezergo.com`) to your DigitalOcean App Platform deployment.

## Prerequisites

- ✅ Application deployed to DigitalOcean App Platform
- ✅ Domain name registered and accessible
- ✅ Access to your domain registrar's DNS management panel
- ✅ DigitalOcean CLI (doctl) installed and authenticated

## DNS Configuration Steps

### Step 1: Get Your App's DigitalOcean URL

First, you need to find your app's default DigitalOcean URL:

```bash
# Get your app ID
doctl apps list

# Get the app's default URL
doctl apps get <your-app-id> --format DefaultIngress --no-header
```

This will return something like: `your-app-name-xyz123.ondigitalocean.app`

### Step 2: Configure DNS Records

You have two options for DNS configuration:

#### Option A: Using DigitalOcean DNS (Recommended)

If you want to use DigitalOcean as your DNS provider:

1. **Add Domain to DigitalOcean**:
   ```bash
   doctl domains create usezergo.com --ip-address 1.2.3.4
   ```
   (Replace 1.2.3.4 with any IP - it will be overridden by CNAME)

2. **Create DNS Records**:
   ```bash
   # CNAME for www subdomain
   doctl domains records create usezergo.com \
     --record-type CNAME \
     --record-name www \
     --record-data your-app-name-xyz123.ondigitalocean.app \
     --record-ttl 3600

   # CNAME for root domain (alias to www)
   doctl domains records create usezergo.com \
     --record-type CNAME \
     --record-name @ \
     --record-data www.usezergo.com \
     --record-ttl 3600
   ```

3. **Update Nameservers**:
   - Go to your domain registrar (GoDaddy, Namecheap, etc.)
   - Update nameservers to DigitalOcean's:
     - `ns1.digitalocean.com`
     - `ns2.digitalocean.com`
     - `ns3.digitalocean.com`

#### Option B: Using Your Current DNS Provider

If you want to keep your current DNS provider:

1. **Add CNAME Record for www**:
   - Type: `CNAME`
   - Name: `www`
   - Value: `your-app-name-xyz123.ondigitalocean.app`
   - TTL: `3600` (1 hour)

2. **Add CNAME Record for Root Domain**:
   - Type: `CNAME` or `ALIAS` (if supported)
   - Name: `@` or leave blank
   - Value: `www.usezergo.com`
   - TTL: `3600` (1 hour)

   **Note**: Some DNS providers don't support CNAME for root domains. In that case:
   - Use an `A` record pointing to DigitalOcean's IP (if available)
   - Or use `ALIAS` record (if supported by your provider)
   - Or use URL forwarding from root to www

### Step 3: Add Domain to DigitalOcean App Platform

1. **Via DigitalOcean Console**:
   - Go to https://cloud.digitalocean.com/apps
   - Select your app: `zergo-os-qsr-platform`
   - Go to **Settings** > **Domains**
   - Click **Add Domain**
   - Enter: `www.usezergo.com`
   - Set as **Primary Domain**
   - Add alias: `usezergo.com` → `www.usezergo.com`

2. **Via Command Line** (if available):
   ```bash
   # Run the automated domain setup script
   chmod +x scripts/setup-domain.sh
   ./scripts/setup-domain.sh
   ```

### Step 4: SSL Certificate Configuration

DigitalOcean App Platform automatically provisions SSL certificates:

1. **Automatic Provisioning**:
   - SSL certificates are automatically requested from Let's Encrypt
   - Process can take up to 24 hours
   - No manual configuration required

2. **Verification**:
   ```bash
   # Check SSL certificate status
   curl -I https://www.usezergo.com

   # Verify redirect from non-www
   curl -I https://usezergo.com
   ```

## DNS Record Examples

### Complete DNS Configuration

```
# DNS Records for usezergo.com
Type    Name    Value                                   TTL
CNAME   www     your-app-name-xyz123.ondigitalocean.app 3600
CNAME   @       www.usezergo.com                        3600

# Optional: Email records (if needed)
MX      @       mail.usezergo.com                       3600
TXT     @       "v=spf1 include:_spf.google.com ~all"   3600
```

### Alternative Configuration (A Records)

If CNAME for root domain is not supported:

```
# Alternative DNS Records
Type    Name    Value                                   TTL
CNAME   www     your-app-name-xyz123.ondigitalocean.app 3600
A       @       [DigitalOcean App Platform IP]          3600
```

## Verification Steps

### Step 1: DNS Propagation Check

```bash
# Check DNS propagation
dig www.usezergo.com
dig usezergo.com

# Check from multiple locations
nslookup www.usezergo.com 8.8.8.8
nslookup www.usezergo.com 1.1.1.1
```

### Step 2: Application Accessibility

```bash
# Test HTTPS access
curl -I https://www.usezergo.com

# Test redirect from non-www
curl -I https://usezergo.com

# Test health endpoint
curl https://www.usezergo.com/api/health
```

### Step 3: SSL Certificate Verification

```bash
# Check SSL certificate details
openssl s_client -connect www.usezergo.com:443 -servername www.usezergo.com

# Verify certificate chain
curl -vI https://www.usezergo.com 2>&1 | grep -i certificate
```

## Troubleshooting

### Common Issues

1. **DNS Not Propagating**:
   - Wait 24-48 hours for full propagation
   - Check TTL values (lower = faster propagation)
   - Use online DNS checker tools

2. **SSL Certificate Issues**:
   - Ensure DNS is properly configured first
   - Wait up to 24 hours for certificate provisioning
   - Check DigitalOcean console for certificate status

3. **Domain Not Working**:
   - Verify DNS records are correct
   - Check domain is added to DigitalOcean app
   - Ensure app is in "ACTIVE" status

4. **Redirect Issues**:
   - Verify CNAME/ALIAS record for root domain
   - Check DigitalOcean domain configuration
   - Test with different browsers/incognito mode

### Diagnostic Commands

```bash
# Check app status
doctl apps get <app-id>

# View app logs
doctl apps logs <app-id>

# Check DNS records
dig +trace www.usezergo.com

# Test from different locations
curl -H "Host: www.usezergo.com" http://your-app-ip/
```

## Security Considerations

### HTTPS Enforcement

- DigitalOcean App Platform automatically redirects HTTP to HTTPS
- SSL certificates are automatically renewed
- HSTS headers are automatically added

### DNS Security

- Use strong passwords for DNS provider accounts
- Enable two-factor authentication
- Monitor DNS changes with alerts
- Consider using DNS security services

## Monitoring and Maintenance

### Regular Checks

- Monitor SSL certificate expiration (auto-renewed)
- Check DNS record integrity monthly
- Monitor domain performance and uptime
- Review security headers and configurations

### Useful Tools

- **DNS Checker**: https://dnschecker.org/
- **SSL Checker**: https://www.ssllabs.com/ssltest/
- **Uptime Monitoring**: Set up alerts for domain availability
- **Performance Monitoring**: Monitor page load times

## Success Criteria

✅ **DNS Resolution**: Both `usezergo.com` and `www.usezergo.com` resolve correctly
✅ **HTTPS Access**: Both domains accessible via HTTPS
✅ **SSL Certificate**: Valid SSL certificate with proper chain
✅ **Redirect**: `usezergo.com` redirects to `www.usezergo.com`
✅ **Application**: All features work correctly on custom domain
✅ **Performance**: Fast DNS resolution and page loading

## Next Steps

After successful DNS configuration:

1. **Test all application features** on the custom domain
2. **Set up monitoring** for uptime and performance
3. **Configure analytics** with the new domain
4. **Update marketing materials** with the custom domain
5. **Set up email** (if needed) with the domain
6. **Plan regular maintenance** and monitoring

The custom domain should be fully functional once DNS propagation is complete and SSL certificates are provisioned.
