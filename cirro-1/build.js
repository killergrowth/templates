const fs = require('fs');
const path = require('path');

const SRC = __dirname;
const DIST = path.join(__dirname, 'dist');

// Pages to assemble (relative to SRC)
const PAGES = [
  'index.html',
  'about.html',
  'contact.html',
  'markets.html',
  'blog.html',
  'careers.html',
  'education.html',
  'help-center.html',
  'customers.html',
  'roadmap.html',
  'legal-docs.html',
  'signin.html',
  'homepage2.html',
  'homepage3.html',
  'homepage4.html',
  'blog-find.html',
  'blog-page-2.html',
  'blog-page-3.html',
  'blog-page-4.html',
  '404.html',
];

// Blog post pages (relative to SRC/blog/)
const BLOG_DIR = path.join(SRC, 'blog');
const blogPages = fs.existsSync(BLOG_DIR)
  ? fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.html'))
  : [];

// Asset folders to copy
const ASSET_FOLDERS = ['css', 'js', 'img', 'fonts'];

// Read partials
const header = fs.readFileSync(path.join(SRC, '_partials', 'header.html'), 'utf8');
const footer = fs.readFileSync(path.join(SRC, '_partials', 'footer.html'), 'utf8');

// Ensure dist exists
fs.mkdirSync(DIST, { recursive: true });

// Assemble top-level pages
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

// Assemble blog post pages
if (blogPages.length > 0) {
  const distBlog = path.join(DIST, 'blog');
  fs.mkdirSync(distBlog, { recursive: true });
  for (const page of blogPages) {
    const srcFile = path.join(BLOG_DIR, page);
    let html = fs.readFileSync(srcFile, 'utf8');
    html = html.replace(/<!-- HEADER -->/, header);
    html = html.replace(/<!-- FOOTER -->/, footer);
    fs.writeFileSync(path.join(distBlog, page), html);
    console.log(`  [built] blog/${page}`);
  }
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
