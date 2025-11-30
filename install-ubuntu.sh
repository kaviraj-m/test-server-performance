#!/bin/bash

echo "🚀 Installing Performance Server on Ubuntu..."
echo ""

# Update system
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Node.js 20.x
echo "📦 Installing Node.js 20.x LTS..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify Node.js installation
echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Install PM2 globally
echo "📦 Installing PM2 globally..."
sudo npm install -g pm2

# Verify PM2 installation
echo "✅ PM2 version: $(pm2 --version)"

# Install build tools
echo "📦 Installing build tools..."
sudo apt install -y build-essential

# Install project dependencies
echo "📦 Installing project dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

# Create logs directory
echo "📁 Creating logs directory..."
mkdir -p logs

echo ""
echo "✅ Installation complete!"
echo ""
echo "📋 Next steps:"
echo "  1. Start the server:    npm run pm2:start"
echo "  2. Check status:       pm2 status"
echo "  3. View logs:          pm2 logs performance-server"
echo "  4. Save PM2 process:    pm2 save"
echo "  5. Setup auto-start:   pm2 startup (then run the generated command)"
echo ""

