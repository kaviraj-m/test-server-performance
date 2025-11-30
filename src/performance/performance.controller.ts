import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { PerformanceService } from './performance.service';
import * as os from 'os';

interface ComputeResult {
  result: string;
  executionTime: number;
  iterations: number;
  cpuUsage: { user: number; system: number };
  timestamp: string;
}

@Controller('api')
export class PerformanceController {
  private lastCpuUsage = process.cpuUsage();
  private lastCheckTime = Date.now();
  private cpuHistory: number[] = []; // Store CPU utilization history for load calculation
  private readonly MAX_HISTORY = 60; // Keep 60 seconds of history

  constructor(private readonly performanceService: PerformanceService) {}

  @Get('health')
  getHealth() {
    return {
      status: 'healthy',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('cpu-info')
  getCpuInfo() {
    const cpus = os.cpus();
    const loadAvg = os.loadavg();
    
    // Calculate CPU utilization using process CPU usage over time
    const currentCpuUsage = process.cpuUsage();
    const currentTime = Date.now();
    const timeDiff = currentTime - this.lastCheckTime; // milliseconds
    
    // Calculate CPU percentage based on process usage
    const userDiff = currentCpuUsage.user - this.lastCpuUsage.user; // microseconds
    const systemDiff = currentCpuUsage.system - this.lastCpuUsage.system; // microseconds
    const totalDiff = userDiff + systemDiff;
    
    // Convert to percentage: (CPU time / elapsed time) * 100
    // timeDiff is in ms, totalDiff is in microseconds, so multiply by 1000
    let cpuUtilization = 0;
    if (timeDiff > 0) {
      cpuUtilization = Math.min((totalDiff / (timeDiff * 1000)) * 100, 100);
    }
    
    // Store in history for load average calculation
    this.cpuHistory.push(cpuUtilization);
    if (this.cpuHistory.length > this.MAX_HISTORY) {
      this.cpuHistory.shift(); // Remove oldest entry
    }
    
    // Calculate Windows-compatible "load average" from CPU history
    // Simulate 1min, 5min, 10min, 15min load averages
    const historyLength = this.cpuHistory.length;
    let load1min = 0;
    let load5min = 0;
    let load10min = 0;
    let load15min = 0;
    
    if (historyLength > 0) {
      // 1-minute average: last 12 samples (assuming ~5 second intervals)
      const samples1min = Math.min(12, historyLength);
      load1min = this.cpuHistory.slice(-samples1min).reduce((a, b) => a + b, 0) / samples1min;
      
      // 5-minute average: last 60 samples
      const samples5min = Math.min(60, historyLength);
      load5min = this.cpuHistory.slice(-samples5min).reduce((a, b) => a + b, 0) / samples5min;
      
      // 10-minute average: last 120 samples
      const samples10min = Math.min(120, historyLength);
      load10min = this.cpuHistory.slice(-samples10min).reduce((a, b) => a + b, 0) / samples10min;
      
      // 15-minute average: all available samples
      load15min = this.cpuHistory.reduce((a, b) => a + b, 0) / historyLength;
    }
    
    // Convert to load average format (divide by 100 to get load per core)
    // Load average typically ranges 0-1 per core, so we divide by 100
    const loadAvg1min = (load1min / 100) * cpus.length;
    const loadAvg5min = (load5min / 100) * cpus.length;
    const loadAvg10min = (load10min / 100) * cpus.length;
    const loadAvg15min = (load15min / 100) * cpus.length;
    
    // Update for next call
    this.lastCpuUsage = currentCpuUsage;
    this.lastCheckTime = currentTime;
    
    // Use system load average if available (Linux/Mac), otherwise use calculated
    const finalLoad1min = (loadAvg && loadAvg[0] > 0) ? loadAvg[0] : loadAvg1min;
    const finalLoad5min = (loadAvg && loadAvg[1] > 0) ? loadAvg[1] : loadAvg5min;
    // For 10min, we always use calculated (system doesn't provide 10min)
    const finalLoad10min = loadAvg10min;
    const finalLoad15min = (loadAvg && loadAvg[2] > 0) ? loadAvg[2] : loadAvg15min;
    
    const totalCpuTime = currentCpuUsage.user + currentCpuUsage.system;
    
    return {
      cpuCount: cpus.length,
      cpuModel: cpus[0]?.model || 'Unknown',
      cpuSpeed: cpus[0]?.speed || 0,
      loadAverage: [finalLoad1min, finalLoad5min, finalLoad10min, finalLoad15min],
      loadAverage1min: finalLoad1min,
      loadAverage5min: finalLoad5min,
      loadAverage10min: finalLoad10min,
      loadAverage15min: finalLoad15min,
      cpuUtilization: cpuUtilization.toFixed(2),
      processCpuUsage: {
        user: currentCpuUsage.user / 1000, // microseconds to milliseconds
        system: currentCpuUsage.system / 1000,
        total: totalCpuTime / 1000,
      },
      uptime: os.uptime(),
    };
  }

  @Get('memory-info')
  getMemoryInfo() {
    const totalMemory = os.totalmem();
    const freeMemory = os.freemem();
    const usedMemory = totalMemory - freeMemory;
    
    return {
      total: totalMemory,
      free: freeMemory,
      used: usedMemory,
      usagePercent: ((usedMemory / totalMemory) * 100).toFixed(2),
    };
  }

  @Get('system-info')
  getSystemInfo() {
    const cpuInfo = this.getCpuInfo();
    const memoryInfo = this.getMemoryInfo();
    
    return {
      platform: os.platform(),
      arch: os.arch(),
      hostname: os.hostname(),
      nodeVersion: process.version,
      pid: process.pid,
      uptime: os.uptime(),
      cpu: {
        ...cpuInfo,
        loadAverage5min: cpuInfo.loadAverage5min,
        loadAverage10min: cpuInfo.loadAverage10min,
      },
      memory: memoryInfo,
      cpuUtilization: cpuInfo.cpuUtilization,
    };
  }

  @Post('compute')
  async compute(@Body() body: { iterations?: number; complexity?: number }) {
    const iterations = body.iterations || 1000000;
    const complexity = body.complexity || 1;
    
    const startTime = Date.now();
    const startCpu = process.cpuUsage();
    
    // CPU-intensive computation
    let result = 0;
    for (let i = 0; i < iterations * complexity; i++) {
      result += Math.sqrt(i) * Math.sin(i) * Math.cos(i);
    }
    
    const endTime = Date.now();
    const endCpu = process.cpuUsage(startCpu);
    
    return {
      result: result.toFixed(2),
      executionTime: endTime - startTime,
      iterations: iterations * complexity,
      cpuUsage: {
        user: endCpu.user / 1000, // microseconds to milliseconds
        system: endCpu.system / 1000,
      },
      timestamp: new Date().toISOString(),
    };
  }

  @Get('stress-test')
  async stressTest(@Query('duration') duration: string = '5000') {
    const durationMs = parseInt(duration, 10);
    const startTime = Date.now();
    const results: ComputeResult[] = [];
    
    while (Date.now() - startTime < durationMs) {
      const result = await this.compute({ iterations: 100000, complexity: 1 });
      results.push(result);
    }
    
    return {
      duration: durationMs,
      requestsProcessed: results.length,
      averageExecutionTime: 
        results.length > 0 
          ? results.reduce((sum, r) => sum + r.executionTime, 0) / results.length
          : 0,
      results: results.slice(0, 10), // Return first 10 results
    };
  }

  @Post('continuous-test')
  async continuousTest(
    @Body() body: { 
      duration?: number; 
      interval?: number; 
      iterations?: number;
      complexity?: number;
    }
  ) {
    const duration = body.duration || 30000; // 30 seconds default
    const interval = body.interval || 1000; // 1 second default
    const iterations = body.iterations || 500000;
    const complexity = body.complexity || 1;
    
    const startTime = Date.now();
    const results: ComputeResult[] = [];
    const endTime = startTime + duration;
    
    while (Date.now() < endTime) {
      const result = await this.compute({ iterations, complexity });
      results.push(result);
      
      // Wait for the specified interval before next test
      if (Date.now() < endTime) {
        await new Promise(resolve => setTimeout(resolve, interval));
      }
    }
    
    const totalDuration = Date.now() - startTime;
    
    return {
      duration: totalDuration,
      interval: interval,
      testsRun: results.length,
      averageExecutionTime: 
        results.length > 0 
          ? results.reduce((sum, r) => sum + r.executionTime, 0) / results.length
          : 0,
      averageCpuUsage: 
        results.length > 0
          ? results.reduce((sum, r) => sum + r.cpuUsage.user + r.cpuUsage.system, 0) / results.length
          : 0,
      totalIterations: results.reduce((sum, r) => sum + r.iterations, 0),
      results: results.slice(-20), // Return last 20 results
    };
  }
}

