import { Module } from '@nestjs/common';
import { SearchController, CommentsController, SavedViewsController } from './workspace.controllers.js';
import { SettingsController } from './settings.controller.js';
import { AuditController, ApiTokensController } from './audit-tokens.controller.js';
import { SearchService } from './search.service.js';
import { TenantsModule } from '../tenants/tenants.module.js';

@Module({
  imports: [TenantsModule],
  controllers: [
    SearchController,
    CommentsController,
    SavedViewsController,
    SettingsController,
    AuditController,
    ApiTokensController,
  ],
  providers: [SearchService],
})
export class WorkspaceModule {}
