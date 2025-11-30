# Performance Testing Server

Backend server for CPU and performance testing.

## Setup

```bash
npm install
```

## Run

```bash
# Development
npm run start:dev

# Production
npm run start
```

Server runs on `http://localhost:3000`

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/system-info` - System information (CPU, Memory, etc.)
- `GET /api/cpu-info` - CPU details
- `GET /api/memory-info` - Memory usage
- `POST /api/compute` - Run CPU-intensive computation
  - Body: `{ "iterations": 1000000, "complexity": 1 }`
- `GET /api/stress-test?duration=5000` - Stress test for specified duration

## Testing

Use the frontend at `performance-test-app` to test server performance.
