import { Body, Controller, Get, NotFoundException, Param, Post, Query, Render, Req, Res, UseFilters } from '@nestjs/common';
import type { Request, Response } from 'express';
import { NotFoundFilter } from '../filters/not-found.filter.js';
import { CreatePasteDto } from './dto/paste.dto.js';
import { PasteService } from './paste.service.js';

@Controller()
export class PasteController {
  constructor(private readonly pasteService: PasteService) {}

  @Get()
  @Render('create')
  root() {}

  @Post('create')
  async create(@Body() { content }: CreatePasteDto, @Res() res: Response) {
    const { id } = await this.pasteService.create(content);
    return res.redirect(`/p/${id}?created=true`);
  }

  @Get('p/:id')
  @Render('view')
  @UseFilters(new NotFoundFilter())
  async findOne(@Param('id') id: string, @Query() query: Request['query'], @Req() req: Request, @Res() res: Response) {
    const paste = await this.pasteService.findOne(id);
    const isJustCreated = 'created' in query;
    const url = `${req.protocol}://${req.get('Host')}${req.originalUrl.split('?')[0]}`;

    if (!paste) {
      throw new NotFoundException();
    }

    res.setHeader('X-Robots-Tag', 'noindex, follow');

    return { paste, isJustCreated, url };
  }
}
