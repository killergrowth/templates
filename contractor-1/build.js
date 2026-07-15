/**
 * build.js - Contractor 1 Template (Wallox)
 * Assembles HTML pages by replacing <!-- HEADER --> and <!-- FOOTER --> placeholders
 * with content from _partials/header.html and _partials/footer.html.
 * Outputs assembled files to dist/.
 *
 * Usage: node build.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const PARTIALS = path.join(ROOT, '_partials');

const PAGES = [
  'index.html',
  'about.html',
  'services.html',
  'project.html',
  'project-details.html',
  'team.html',
  'contact.html',
  'blog-grid.html',
  'blog-details.html',
  'faq.html',
  'gallery.html',
];

// Asset folders to copy into dist (paths relative to ROOT)
const ASSET_DIRS = ['assets'];

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// ------------------------------------------------------------------
// Load partials
// ------------------------------------------------------------------

const header = fs.readFileSync(path.join(PARTIALS, 'header.html'), 'utf8');
const footer = fs.readFileSync(path.join(PARTIALS, 'footer.html'), 'utf8');

// ------------------------------------------------------------------
// Prepare dist/
// ------------------------------------------------------------------

ensureDir(DIST);

// Copy asset directories
for (const dir of ASSET_DIRS) {
  const src = path.join(ROOT, dir);
  const dest = path.join(DIST, dir);
  copyDir(src, dest);
  if (fs.existsSync(src)) {
    console.log(`Copied ${dir}/ -> dist/${dir}/`);
  }
}

// ------------------------------------------------------------------
// Assemble pages
// ------------------------------------------------------------------

let built = 0;
let skipped = 0;

for (const page of PAGES) {
  const srcPath = path.join(ROOT, page);
  if (!fs.existsSync(srcPath)) {
    console.warn(`SKIP  ${page} (not found)`);
    skipped++;
    continue;
  }

  let html = fs.readFileSync(srcPath, 'utf8');

  // Replace header placeholder
  if (html.includes('<!-- HEADER -->')) {
    html = html.replace('<!-- HEADER -->', header);
  } else {
    console.warn(`WARN  ${page}: no <!-- HEADER --> placeholder found`);
  }

  // Replace footer placeholder
  if (html.includes('<!-- FOOTER -->')) {
    html = html.replace('<!-- FOOTER -->', footer);
  } else {
    console.warn(`WARN  ${page}: no <!-- FOOTER --> placeholder found`);
  }

  fs.writeFileSync(path.join(DIST, page), html, 'utf8');
  console.log(`Built ${page} -> dist/${page}`);
  built++;
}

console.log(`\nDone. ${built} pages built, ${skipped} skipped.`);
