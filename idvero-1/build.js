const fs = require('fs');
const path = require('path');

const SRC = __dirname;
const DIST = path.join(__dirname, 'dist');

// Pages to assemble
const PAGES = [
  'index.html',
  'index-2.html',
  'about.html',
  'benefits.html',
  'service-one.html',
  'service-two.html',
  'personal-insurance.html',
  'business-insurance.html',
  'car-insurance.html',
  'health-insurance.html',
  'blog.html',
  'blog-single.html',
  'contact.html',
  'error.html',
];

// Asset folders to copy
const ASSET_FOLDERS = ['css', 'js', 'images', 'fonts'];

// Read partials
const header = fs.readFileSync(path.join(SRC, '_partials', 'header.html'), 'utf8');
const footer = fs.readFileSync(path.join(SRC, '_partials', 'footer.html'), 'utf8');

// Ensure dist exists
fs.mkdirSync(DIST, { recursive: true });

// Assemble pages
for (const page of PAGES) {
  const srcFile = path.join(SRC, page);
  if (!fs.existsSync(srcFile)) {
    console.warn(`  [skip] ${page} not found`);
    continue;
  }
  let html = fs.readFileSync(srcFile, 'utf8');
  html = html.replace(/<!-- HEADER -->/, header);
  html = html.replace(/<!-- FOOTER -->/, footer);
  fs.writeFileSync(path.join(DIST, page), html);
  console.log(`  [built] ${page}`);
}

// Copy asset folders
for (const folder of ASSET_FOLDERS) {
  const srcFolder = path.join(SRC, folder);
  const destFolder = path.join(DIST, folder);
  if (!fs.existsSync(srcFolder)) continue;
  fs.mkdirSync(destFolder, { recursive: true });
  copyDir(srcFolder, destFolder);
  console.log(`  [copied] ${folder}/`);
}

console.log('\nBuild complete → dist/');

function copyDir(src, dest) {
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}
