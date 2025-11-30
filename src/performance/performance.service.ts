import { Injectable } from '@nestjs/common';

@Injectable()
export class PerformanceService {
  getHello(): string {
    return 'Performance Testing Service';
  }
}

