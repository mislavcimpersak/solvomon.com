// Copies third party front-end dependencies from node_modules into vendor/.
import fs from 'node:fs';

const COPIES = {
  'node_modules/bootstrap/dist/css': 'vendor/bootstrap/css',
  'node_modules/bootstrap/dist/js': 'vendor/bootstrap/js',
  'node_modules/@fortawesome/fontawesome-free/css': 'vendor/fontawesome-free/css',
  'node_modules/@fortawesome/fontawesome-free/webfonts': 'vendor/fontawesome-free/webfonts',
};

fs.rmSync('vendor', { recursive: true, force: true });
for (const [from, to] of Object.entries(COPIES)) {
  fs.cpSync(from, to, { recursive: true });
}
