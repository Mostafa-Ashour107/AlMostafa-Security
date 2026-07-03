# Deployment Guide / دليل النشر

## Quick Deployment Options

### 1. GitHub Pages (Free & Easy)

#### Step 1: Enable GitHub Pages
1. Go to your repository settings
2. Scroll to "Pages" section
3. Select "main" branch as source
4. Save

**Your site will be available at**: `https://Mostafa-Ashour107.github.io/AlMostafa-Security/`

#### Step 2: Custom Domain (Optional)
1. Add a CNAME file with your domain
2. Configure DNS records pointing to GitHub Pages
3. Enable HTTPS in settings

---

### 2. Netlify (Recommended)

#### Step 1: Connect Repository
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Choose GitHub and select your repository
4. Click "Deploy"

#### Step 2: Custom Domain (Optional)
1. Go to Site settings
2. Add custom domain
3. Follow DNS configuration

**Benefits**:
- Automatic deployments on push
- Built-in SSL certificate
- Fast CDN
- Easy rollback

---

### 3. Vercel

1. Visit [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Click Deploy
4. Your site goes live instantly

---

### 4. Self-Hosted (VPS)

#### Using Ubuntu Server + Nginx

```bash
# 1. SSH into your server
ssh root@your_server_ip

# 2. Install Nginx
sudo apt update
sudo apt install nginx -y

# 3. Clone your repository
cd /var/www
git clone https://github.com/Mostafa-Ashour107/AlMostafa-Security.git
cd AlMostafa-Security

# 4. Configure Nginx
sudo nano /etc/nginx/sites-available/default
```

Add this configuration:
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name _;

    root /var/www/AlMostafa-Security;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

```bash
# 5. Test and reload Nginx
sudo nginx -t
sudo systemctl reload nginx

# 6. Set up SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com
```

---

## Environment Variables (If Backend Added Later)

Create a `.env` file:
```
VITE_API_URL=https://your-api.com
VITE_CONTACT_EMAIL=contact@almostafa-security.com
```

---

## Performance Optimization

### 1. Image Optimization
```bash
# Install ImageMagick
sudo apt install imagemagick

# Convert images to WebP for better compression
convert image.png -define webp:method=6 image.webp
```

### 2. Enable Gzip Compression (Nginx)
```nginx
gzip on;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss;
gzip_min_length 1000;
```

### 3. Add Cache Headers
```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 365d;
    add_header Cache-Control "public, immutable";
}
```

---

## Monitoring & Analytics

### Add Google Analytics
1. Go to [google.com/analytics](https://google.com/analytics)
2. Create new property
3. Add tracking code to `</head>` in index.html:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## SSL Certificate (HTTPS)

### Using Let's Encrypt (Free)
```bash
# For Nginx
sudo certbot --nginx -d yourdomain.com

# For Apache
sudo certbot --apache -d yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

---

## Backup Strategy

```bash
# Create backup
tar -czf backup-$(date +%Y%m%d).tar.gz /var/www/AlMostafa-Security/

# Store in safe location
mv backup-*.tar.gz /backup/
```

---

## CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

---

## Troubleshooting

### 404 Error on GitHub Pages
- Ensure `index.html` is in root directory
- Check branch name matches settings
- Clear browser cache

### CORS Issues
- If adding backend API, configure CORS headers
- Use proxy for cross-origin requests

### Slow Loading
- Optimize images
- Enable compression
- Use CDN
- Minimize CSS/JS files

---

## Next Steps

1. ✅ Choose hosting platform
2. ✅ Set up custom domain
3. ✅ Enable HTTPS
4. ✅ Add analytics
5. ✅ Test on mobile devices
6. ✅ Monitor performance

For questions, contact: [Mostafa-Ashour107](https://github.com/Mostafa-Ashour107)
