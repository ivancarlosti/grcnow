import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './common/prisma/prisma.service.js';
import { Public } from './common/auth/auth.decorators.js';
import { env } from './config.js';

@Controller('api/health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Public()
  @Get()
  async health() {
    let database = false;
    try {
      await this.prisma.base.$queryRaw`SELECT 1`;
      database = true;
    } catch {
      database = false;
    }
    return {
      status: database ? 'ok' : 'degraded',
      database,
      authMethod: env.authMethod,
      storage: env.storageDriver,
      version: process.env.APP_VERSION || '0.1.0',
      timestamp: new Date().toISOString(),
    };
  }
}
