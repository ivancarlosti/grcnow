import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { KeycloakService } from './keycloak.service.js';

@Module({
  controllers: [AuthController],
  providers: [AuthService, KeycloakService],
  exports: [AuthService, KeycloakService],
})
export class AuthModule {}
