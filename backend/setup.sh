#!/bin/bash

# setup.sh - Deployment Script for Google Cloud e2-medium (Ubuntu 22.04 LTS)
# USAGE: sudo ./setup.sh

set -e

echo "=== 1. SETTING UP SWAP FILE (SAFETY NET) ==="
# Check if swapfile exists
if [ -f /swapfile ]; then
    echo "Swap file already exists. Skipping."
else
    fallocate -l 2G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' | tee -a /etc/fstab
    echo "Swap file created (2GB)."
fi

# Verify Swap
free -h

echo "=== 2. INSTALLING NODE.js 20 (LTS) ==="
apt-get update
apt-get install -y curl
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

echo "=== 3. INSTALLING SYSTEM DEPENDENCIES (Ubuntu 22.04) ==="
# Install dependencies required for Puppeteer/Chrome to run 
# Updated for Ubuntu 22.04 compatibility
apt-get install -y wget gnupg \
    ca-certificates \
    fonts-liberation \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libc6 \
    libcairo2 \
    libcups2 \
    libdbus-1-3 \
    libexpat1 \
    libfontconfig1 \
    libgbm1 \
    libgcc1 \
    libglib2.0-0 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libpango-1.0-0 \
    libpangocairo-1.0-0 \
    libstdc++6 \
    libx11-6 \
    libx11-xcb1 \
    libxcb1 \
    libxcomposite1 \
    libxcursor1 \
    libxdamage1 \
    libxext6 \
    libxfixes3 \
    libxi6 \
    libxrandr2 \
    libxrender1 \
    libxss1 \
    libxtst6 \
    lsb-release \
    xdg-utils

echo "=== 4. INSTALLING PM2 & NGINX ==="
npm install -g pm2
apt-get install -y nginx ufw

echo "=== 5. CONFIGURING FIREWALL ==="
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
echo "y" | ufw enable

echo "=== 6. INSTALLING NODE DEPENDENCIES ==="
# This script should be run inside /backend
if [ -f package.json ]; then
    npm install
else
    echo "Warning: package.json not found. Run 'npm install' manually in backend/."
fi

echo "=== 7. SETTING UP NGINX REVERSE PROXY (TEMPLATE) ==="
cat > /etc/nginx/sites-available/compliance-scanner <<EOF
server {
    listen 80;
    server_name _; # Change this to your domain later

    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

ln -sf /etc/nginx/sites-available/compliance-scanner /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
systemctl restart nginx

echo "=== SETUP COMPLETE ==="
echo "Node version: $(node -v)"
echo "PM2 version: $(pm2 -v)"
echo "Nginx status: $(systemctl is-active nginx)"
echo "You can now run: pm2 start server.js --name compliance-backend"
