import { Controller, Get } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import type { HealthResponse } from '@orbita/contracts';

@SkipThrottle()
@Controller('health')
export class HealthController {
  /** Must not query the database, so Neon can suspend while the API is idle. */
  @Get()
  getHealth(): HealthResponse {
    return { status: 'ok' };
  }
}
