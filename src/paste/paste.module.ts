import { Module } from '@nestjs/common';
import { PasteController } from './paste.controller.js';
import { Paste } from './entities/paste.entity.js';
import { PasteService } from './paste.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Paste])],
  controllers: [PasteController],
  providers: [PasteService],
})
export class PasteModule {}
