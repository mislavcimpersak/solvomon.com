// Development server: builds the site, serves it on http://localhost:3000,
// rebuilds CSS and JS when their sources change, and reloads the browser.
import { execSync } from 'node:child_process';
import browserSync from 'browser-sync';

const run = (script) => execSync(`npm run --silent ${script}`, { stdio: 'inherit' });

// A failed rebuild is already printed; keep serving the last good build.
const rebuild = (script) => {
  try {
    run(script);
    return true;
  } catch {
    return false;
  }
};

run('build');

const bs = browserSync.create();

bs.watch('scss/**/*.scss').on('change', () => rebuild('css') && bs.reload('*.css'));
bs.watch(['js/agency.js', 'js/contact_me.js']).on('change', () => rebuild('js') && bs.reload());
bs.watch('index.html').on('change', () => bs.reload());

bs.init({ server: './', port: 3000 });
