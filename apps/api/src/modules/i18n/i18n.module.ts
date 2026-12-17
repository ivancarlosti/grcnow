import { Global, Module } from '@nestjs/common';
import { I18nController } from './i18n.controller.js';
import { I18nService } from './i18n.service.js';

@Global()
@Module({
  controllers: [I18nController],
  providers: [I18nService],
  exports: [I18nService],
})
export class I18nModule {}
