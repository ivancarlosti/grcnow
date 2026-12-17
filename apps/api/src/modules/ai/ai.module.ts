import { Module } from '@nestjs/common';
import { AIController, AIService } from './ai.service.js';
import { MCPController, MCPService } from './mcp.controller.js';
import { DashboardModule } from '../dashboard/dashboard.module.js';

@Module({
  imports: [DashboardModule],
  controllers: [AIController, MCPController],
  providers: [AIService, MCPService],
})
export class AIModule {}
