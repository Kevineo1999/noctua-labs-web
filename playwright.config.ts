import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { defineConfig } from '@playwright/test';

if (!process.env.TEST_WORKER_INDEX && !process.argv.includes('--list')) {
  execFileSync(process.execPath, ['./node_modules/astro/astro.js', 'build'], {
    stdio: 'ignore',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  const mime: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
  const server = http.createServer((req, res) => {
    const urlPath = (req.url?.split('?')[0] ?? '/').replace(/\/$/, '/index.html');
    const filePath = path.join(process.cwd(), 'dist', urlPath);
    if (!fs.existsSync(filePath)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] ?? 'application/octet-stream' }).end(fs.readFileSync(filePath));
  });
  server.listen(4321, '127.0.0.1').unref();
}

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  workers: 2,
  timeout: 15000,
  use: {
    baseURL: 'http://127.0.0.1:4321',
    channel: 'chrome',
    launchOptions: { args: ['--no-sandbox', '--disable-features=NetworkServiceSandbox'] },
  },
});
