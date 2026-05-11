# ================================================================
# Deployment Instructions for Hostinger VPS
# ================================================================

## Prerequisites
- Hostinger VPS with SSH root access
- Domain `newarebattery.com` pointed to your VPS IP via DNS A record
- Node.js 18+ installed on VPS (for local builds, not needed on server)

## Step 1 — Build the Project Locally

```bash
cd neware-website
npm install
npm run build
```

This generates the `dist/` folder with production-ready static files.

## Step 2 — Upload to VPS

### Option A: rsync (recommended)
```bash
rsync -avz --delete dist/ root@YOUR_VPS_IP:/var/www/newarebattery.com/
```

### Option B: SCP
```bash
scp -r dist/* root@YOUR_VPS_IP:/var/www/newarebattery.com/
```

## Step 3 — Nginx Setup

```bash
# Create directory
sudo mkdir -p /var/www/newarebattery.com

# Copy dist contents
sudo cp -r dist/* /var/www/newarebattery.com/

# Install nginx config
sudo cp deploy/nginx.conf /etc/nginx/sites-available/newarebattery.com

# Enable site
sudo ln -sf /etc/nginx/sites-available/newarebattery.com /etc/nginx/sites-enabled/

# Test config
sudo nginx -t

# Reload nginx
sudo systemctl reload nginx
```

## Step 4 — SSL (Let's Encrypt)

```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx -y

# Obtain certificate
sudo certbot --nginx -d newarebattery.com -d www.newarebattery.com

# Auto-renewal (certbot adds this automatically)
sudo systemctl status certbot.timer
```

## Step 5 — Verify

1. Visit https://newarebattery.com
2. Check DevTools > Network — no 404 resources
3. Test all routes: /products, /about, /contact, /products/bts4000
4. Run: https://pagespeed.google.com/  — target 90+ on all metrics

## Directory Structure on VPS

```
/var/www/newarebattery.com/
  dist/
    index.html
    assets/
      index-*.js
      index-*.css
    favicon.svg
    sitemap.xml
    robots.txt
```

## Useful Commands

```bash
# View nginx error logs
sudo tail -f /var/log/nginx/newarebattery_error.log

# Check SSL expiry
sudo certbot certificates

# Force renew SSL
sudo certbot renew --force-renewal

# Reload after file updates
sudo systemctl reload nginx
```

## Cloudflare Users

If using Cloudflare CDN + SSL:
1. Set SSL mode to **Full** (not Flexible)
2. Set cache level to **Standard**
3. Enable "Always Use HTTPS"
4. The Nginx SSL section can use Cloudflare origin certs instead
5. Update DNS: A record points to VPS IP, proxy mode ON (orange cloud)
