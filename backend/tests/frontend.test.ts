import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import express from 'express';
import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';
import { serveFrontend } from '../src/middleware/frontend.js';

const dir = mkdtempSync(path.join(tmpdir(), 'fb-web-'));
mkdirSync(path.join(dir, 'assets'));
writeFileSync(path.join(dir, 'index.html'), '<div id="root"></div>');
writeFileSync(path.join(dir, 'assets', 'app.js'), '1');
afterAll(() => rmSync(dir, { recursive: true }));

const app = express();
app.use(serveFrontend(dir));
app.use((_req, res) => res.status(404).json({ error: 'api' }));

describe('serving the web app from the API process', () => {
  it('returns the app for page routes, with its own security policy', async () => {
    const res = await request(app).get('/donor/donations');
    expect(res.status).toBe(200);
    expect(res.text).toContain('id="root"');
    expect(res.headers['content-security-policy']).toContain('tile.openstreetmap.org');
  });
  it('caches built assets and reports missing ones', async () => {
    expect((await request(app).get('/assets/app.js')).headers['cache-control']).toContain('immutable');
    expect((await request(app).get('/assets/missing.js')).status).toBe(404);
  });
  it('leaves API paths alone', async () => {
    expect((await request(app).get('/api/unknown')).body).toEqual({ error: 'api' });
  });
});
