import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';
import { AuditService } from './audit/audit.service.js';
import { EventsService } from './events/events.service.js';
import { StatusRulesService } from './status/status-rules.service.js';
import { CrudService } from './crud/crud.service.js';

/**
 * Shared infrastructure providers. Kept global so feature modules can inject
 * them without re-importing, and so Prisma stays a single connection pool.
 */
@Global()
@Module({
  providers: [PrismaService, AuditService, EventsService, StatusRulesService, CrudService],
  exports: [PrismaService, AuditService, EventsService, StatusRulesService, CrudService],
})
export class CoreModule {}
