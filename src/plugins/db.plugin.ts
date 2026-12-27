import { TypeOrmModule, type TypeOrmModuleOptions } from '@nestjs/typeorm';
import { config } from '../config.js';

function getConnectionOptions(): TypeOrmModuleOptions {
  const type = config.get('db.type');

  if (type === 'sqlite') {
    return { type: 'better-sqlite3', database: config.get('db.path') };
  }

  return {
    type,
    url: config.get('db.url'),
    ssl: config.get('db.ssl') ? { rejectUnauthorized: false } : undefined,
  } as TypeOrmModuleOptions;
}

export default TypeOrmModule.forRoot({
  ...getConnectionOptions(),
  autoLoadEntities: true,
  synchronize: true,
});
