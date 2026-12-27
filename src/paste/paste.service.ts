import { Injectable, Logger } from '@nestjs/common';
import { Paste } from './entities/paste.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, Repository } from 'typeorm';
import { Interval } from '@nestjs/schedule';
import { config } from '../config.js';

@Injectable()
export class PasteService {
  private readonly logger = new Logger(PasteService.name);

  constructor(
    @InjectRepository(Paste)
    private pasteRepository: Repository<Paste>,
  ) {}

  create(content: string) {
    return this.pasteRepository.save({ content, createdAt: new Date() });
  }

  findOne(id: string) {
    return this.pasteRepository.findOneBy({ id });
  }

  remove(id: string) {
    return this.pasteRepository.delete(id);
  }

  @Interval(config.get('checkOutdatedInterval'))
  async removeOutdated() {
    this.logger.log('Starting cleanup job');

    const oldestAllowed = new Date(Date.now() - config.get('millisBeforeOutdated'));
    const { affected } = await this.pasteRepository.delete({ createdAt: LessThanOrEqual(oldestAllowed) });

    this.logger.log(`Cleanup job done. Deleted ${affected ?? 0} pastes.`);
  }
}
