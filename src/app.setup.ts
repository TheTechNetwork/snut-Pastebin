import { ValidationPipe } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import compression from 'compression';
import type { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { join } from 'node:path';
import { config } from './config.js';
import { formatDuration } from './shared/duration.js';

const root = join(import.meta.dirname, '..');

export function setupApp(app: NestExpressApplication) {
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: true,
        directives: { 'object-src': ["'self'"] },
      },
    }),
  );
  app.use(compression());

  app.useStaticAssets(join(root, 'node_modules/spectre.css/dist'));
  app.useStaticAssets(join(root, 'public'));
  app.setBaseViewsDir(join(root, 'views'));
  app.setViewEngine('pug');

  app.useGlobalPipes(new ValidationPipe());

  app.use((_: Request, res: Response, next: NextFunction) => {
    res.locals.version = 'v' + config.get('version');
    res.locals.ttl = formatDuration(config.get('millisBeforeOutdated'));
    next();
  });

  app.enableShutdownHooks();

  return app;
}
