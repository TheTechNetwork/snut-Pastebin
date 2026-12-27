import { type MiddlewareConsumer, Module, type NestModule } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

import DBModule from './plugins/db.plugin.js';
import SchedulerModule from './plugins/scheduler.plugin.js';
import { PasteModule } from './paste/paste.module.js';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { config } from './config.js';
import { RouteLoggerMiddleware } from './middlewares/route-logger.middleware.js';

@Module({
  imports: [
    DBModule,
    SchedulerModule,
    PasteModule,
    ThrottlerModule.forRoot([
      {
        ttl: config.get('throttle.ttl'),
        limit: config.get('throttle.limit'),
      },
    ]),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RouteLoggerMiddleware).forRoutes('{*splat}');
  }
}
