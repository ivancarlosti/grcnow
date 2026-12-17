import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { CoreModule } from './common/core.module.js';
import { AuthGuard } from './common/auth/auth.guard.js';
import { TenantGuard } from './common/auth/tenant.guard.js';
import { PermissionsGuard } from './common/auth/permissions.guard.js';
import { RequestContextInterceptor } from './common/auth/request-context.interceptor.js';
import { AuditInterceptor } from './common/audit/audit.interceptor.js';
import { AllExceptionsFilter } from './common/http/all-exceptions.filter.js';
import { SettingsModule } from './modules/settings/settings.module.js';
import { I18nModule } from './modules/i18n/i18n.module.js';
import { StorageModule } from './modules/storage/storage.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { FilesModule } from './modules/files/files.module.js';
import { RecordsModule } from './modules/records/records.module.js';
import { TenantsModule } from './modules/tenants/tenants.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { RolesModule } from './modules/roles/roles.module.js';
import { DashboardModule } from './modules/dashboard/dashboard.module.js';
import { ComplianceModule } from './modules/compliance/compliance.module.js';
import { NotificationsModule } from './modules/notifications/notifications.module.js';
import { WorkspaceModule } from './modules/workspace/workspace.module.js';
import { PublicModule } from './modules/public/public.module.js';
import { AIModule } from './modules/ai/ai.module.js';
import { HealthController } from './health.controller.js';
import { env } from './config.js';

@Module({
  imports: [
    JwtModule.register({ global: true, secret: env.jwtSecret }),
    CoreModule,
    SettingsModule,
    I18nModule,
    StorageModule,
    AuthModule,
    FilesModule,
    RecordsModule,
    TenantsModule,
    UsersModule,
    RolesModule,
    DashboardModule,
    ComplianceModule,
    NotificationsModule,
    WorkspaceModule,
    PublicModule,
    AIModule,
  ],
  controllers: [HealthController],
  providers: [
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: TenantGuard },
    { provide: APP_GUARD, useClass: PermissionsGuard },
    { provide: APP_INTERCEPTOR, useClass: RequestContextInterceptor },
    { provide: APP_INTERCEPTOR, useClass: AuditInterceptor },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
  ],
})
export class AppModule {}
