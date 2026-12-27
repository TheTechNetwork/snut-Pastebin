import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { setupApp } from './app.setup.js';
import { config } from './config.js';

const app = await NestFactory.create<NestExpressApplication>(AppModule);

// toString() masks the values marked as sensitive, such as the database URL.
new Logger('Config').log(config.toString());

setupApp(app);

await app.listen(config.get('port'));
