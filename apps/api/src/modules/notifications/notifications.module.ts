import { Module } from '@nestjs/common';
import { NotificationsController, WebhooksController } from './notifications.controller.js';
import { NotificationsService } from './notifications.service.js';
import { WebhooksService } from './webhooks.service.js';
import { AutomationService } from './automation.service.js';
import { MailService } from './mail.service.js';
import { QueuesService } from './queues.service.js';
import { EventsListener } from './events.listener.js';

@Module({
  controllers: [NotificationsController, WebhooksController],
  providers: [
    QueuesService,
    NotificationsService,
    WebhooksService,
    AutomationService,
    MailService,
    EventsListener,
  ],
  exports: [NotificationsService, WebhooksService, QueuesService, MailService],
})
export class NotificationsModule {}
