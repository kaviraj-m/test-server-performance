# PM2 Setup for Performance Server

PM2 is a production process manager for Node.js applications that keeps your application alive forever, reloads it without downtime, and facilitates common system admin tasks.

## Installation

PM2 is already installed as a dev dependency. If you need to install it globally:

```bash
npm install -g pm2
```

## Quick Start

### 1. Build the application

```bash
npm run build
```

### 2. Start with PM2

```bash
npm run pm2:start
```

Or directly:
```bash
pm2 start ecosystem.config.js
```

## Available PM2 Commands

```bash
# Start the server
npm run pm2:start

# Stop the server
npm run pm2:stop

# Restart the server
npm run pm2:restart

# Delete from PM2
npm run pm2:delete

# View logs
npm run pm2:logs

# Monitor (real-time)
npm run pm2:monit

# Check status
npm run pm2:status
```

## PM2 Direct Commands

```bash
# Start
pm2 start ecosystem.config.js

# Stop
pm2 stop performance-server

# Restart
pm2 restart performance-server

# Delete
pm2 delete performance-server

# View logs
pm2 logs performance-server

# Monitor
pm2 monit

# Status
pm2 status

# Save PM2 process list (for auto-start on reboot)
pm2 save

# Setup PM2 to start on system boot
pm2 startup
```

## Features

- **Auto-restart**: Automatically restarts if the app crashes
- **Logging**: All logs saved to `./logs/` directory
- **Memory limit**: Auto-restarts if memory exceeds 1GB
- **Zero-downtime**: Can reload without stopping the server
- **Monitoring**: Real-time monitoring with `pm2 monit`

## Logs

Logs are stored in:
- `./logs/out.log` - Standard output
- `./logs/err.log` - Error output

View logs in real-time:
```bash
pm2 logs performance-server
```

## Monitoring

View real-time monitoring:
```bash
pm2 monit
```

This shows:
- CPU usage
- Memory usage
- Logs
- Process status

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Start with PM2:
```bash
npm run pm2:start
```

3. Save PM2 process list:
```bash
pm2 save
```

4. Setup PM2 to start on system boot:
```bash
pm2 startup
```

## Configuration

The PM2 configuration is in `ecosystem.config.js`. You can modify:
- `instances`: Number of instances (use `max` for cluster mode)
- `max_memory_restart`: Memory limit before restart
- `PORT`: Server port
- `NODE_ENV`: Environment (production/development)

