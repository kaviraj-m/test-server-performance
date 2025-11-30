# Ubuntu Setup Guide for Performance Server

Complete guide to install and run the performance server on Ubuntu.

## Prerequisites

### 1. Update System

```bash
sudo apt update
sudo apt upgrade -y
```

### 2. Install Node.js and npm

#### Option A: Using NodeSource (Recommended - Latest LTS)

```bash
# Install Node.js 20.x LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version
```

#### Option B: Using Ubuntu Repository

```bash
sudo apt install -y nodejs npm
```

### 3. Install PM2 Globally

```bash
sudo npm install -g pm2
```

### 4. Install Build Tools (for native modules)

```bash
sudo apt install -y build-essential
```

## Project Setup

### 1. Navigate to Project Directory

```bash
cd /path/to/performance-server
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Build the Application

```bash
npm run build
```

## Running with PM2

### Start the Server

```bash
npm run pm2:start
```

Or directly:
```bash
pm2 start ecosystem.config.js
```

### Check Status

```bash
npm run pm2:status
# or
pm2 status
```

### View Logs

```bash
npm run pm2:logs
# or
pm2 logs performance-server
```

### Monitor Real-time

```bash
npm run pm2:monit
# or
pm2 monit
```

## PM2 Management Commands

```bash
# Start
pm2 start ecosystem.config.js

# Stop
pm2 stop performance-server

# Restart
pm2 restart performance-server

# Delete
pm2 delete performance-server

# Reload (zero-downtime)
pm2 reload performance-server

# View all processes
pm2 list

# View logs
pm2 logs performance-server

# Clear logs
pm2 flush

# Monitor
pm2 monit
```

## Setup PM2 to Start on System Boot

### 1. Save Current PM2 Process List

```bash
pm2 save
```

### 2. Generate Startup Script

```bash
pm2 startup
```

This will output a command like:
```bash
sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u your_username --hp /home/your_username
```

### 3. Run the Generated Command

Copy and run the command from step 2.

### 4. Verify

```bash
# Restart your system or run:
sudo systemctl status pm2-your_username

# Check if PM2 processes are running
pm2 list
```

## Firewall Configuration (if needed)

If you need to access the server from outside:

```bash
# Allow port 3000
sudo ufw allow 3000/tcp

# Check firewall status
sudo ufw status
```

## Environment Variables

Create a `.env` file if needed:

```bash
nano .env
```

Add:
```
PORT=3000
NODE_ENV=production
```

## Troubleshooting

### Check if Node.js is installed correctly

```bash
which node
which npm
node --version
npm --version
```

### Check PM2 installation

```bash
which pm2
pm2 --version
```

### View PM2 logs

```bash
pm2 logs performance-server --lines 100
```

### Check if port is in use

```bash
sudo netstat -tulpn | grep 3000
# or
sudo ss -tulpn | grep 3000
```

### Restart PM2 daemon

```bash
pm2 kill
pm2 resurrect
```

## Complete Installation Script

Save this as `install-ubuntu.sh` and run: `chmod +x install-ubuntu.sh && ./install-ubuntu.sh`

```bash
#!/bin/bash

echo "🚀 Installing Performance Server on Ubuntu..."

# Update system
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Node.js 20.x
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 globally
echo "📦 Installing PM2..."
sudo npm install -g pm2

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
mkdir -p logs

echo "✅ Installation complete!"
echo ""
echo "To start the server:"
echo "  npm run pm2:start"
echo ""
echo "To check status:"
echo "  pm2 status"
echo ""
echo "To view logs:"
echo "  pm2 logs performance-server"
```

## Quick Reference

```bash
# Full setup
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs build-essential
sudo npm install -g pm2
npm install
npm run build
npm run pm2:start
pm2 save
pm2 startup  # Follow the instructions
```

## Production Deployment Checklist

- [ ] Node.js installed (v18+)
- [ ] PM2 installed globally
- [ ] Dependencies installed (`npm install`)
- [ ] Application built (`npm run build`)
- [ ] Server started with PM2 (`npm run pm2:start`)
- [ ] PM2 process saved (`pm2 save`)
- [ ] PM2 startup configured (`pm2 startup`)
- [ ] Firewall configured (if needed)
- [ ] Logs directory created
- [ ] Server accessible on port 3000

