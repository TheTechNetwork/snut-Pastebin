import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import request from 'supertest';
import type { Repository } from 'typeorm';
import { AppModule } from '../src/app.module.js';
import { setupApp } from '../src/app.setup.js';
import { Paste } from '../src/paste/entities/paste.entity.js';
import { PasteService } from '../src/paste/paste.service.js';

describe('App (e2e)', () => {
  let app: NestExpressApplication;

  beforeEach(async () => {
    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] }).compile();

    app = setupApp(moduleFixture.createNestApplication<NestExpressApplication>());
    await app.init();
  });

  afterEach(() => app.close());

  const http = () => request(app.getHttpServer());

  it('shows the form with the configured lifetime', async () => {
    const { text } = await http().get('/').expect(200);

    expect(text).toContain('<textarea');
    expect(text).toContain('expire in 1 hour');
  });

  it('serves the stylesheets', async () => {
    await http().get('/spectre.min.css').expect(200);
    await http().get('/style.css').expect(200);
  });

  it('creates a paste and shows it escaped', async () => {
    const { headers } = await http().post('/create').type('form').send({ content: '<b>hello</b>' }).expect(302);
    expect(headers.location).toMatch(/^\/p\/[\da-f-]{36}\?created=true$/);

    const created = await http().get(headers.location).expect(200).expect('X-Robots-Tag', 'noindex, follow');
    expect(created.text).toContain('&lt;b&gt;hello&lt;/b&gt;');
    expect(created.text).toContain('Share this snippet');

    const shared = await http().get(headers.location.split('?')[0]).expect(200);
    expect(shared.text).not.toContain('Share this snippet');
  });

  it.each([{}, { content: '' }, { content: 'a'.repeat(5001) }])('refuses invalid content', async (body) => {
    await http().post('/create').type('form').send(body).expect(400);
  });

  it('refuses a request without a body', async () => {
    await http().post('/create').expect(400);
  });

  it('shows the error page for an unknown paste', async () => {
    const { text } = await http().get('/p/unknown').expect(404);
    expect(text).toContain('Error 404');
  });

  it('deletes only the expired pastes', async () => {
    const service = app.get(PasteService);
    const repository = app.get<Repository<Paste>>(getRepositoryToken(Paste));
    const fresh = await service.create('fresh');
    const expired = await service.create('expired');
    await repository.update(expired.id, { createdAt: new Date(Date.now() - 3_600_001) });

    await service.removeOutdated();

    await http().get(`/p/${fresh.id}`).expect(200);
    await http().get(`/p/${expired.id}`).expect(404);
  });

  it('allows exactly the configured number of requests', async () => {
    for (let i = 0; i < 10; i++) {
      await http().get('/').expect(200);
    }
    await http().get('/').expect(429);
  });
});
