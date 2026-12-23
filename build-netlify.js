const fs = require('fs');
const path = require('path');

const root = __dirname;
const output = path.join(root, 'dist');
const certificates = path.join(root, 'certificates');
const deployUrl = process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.SITE_URL;

if (!deployUrl) {
  throw new Error('Netlify did not provide a site URL. Set SITE_URL to build outside Netlify.');
}

const site = new URL(deployUrl);
if (site.protocol !== 'https:' && site.protocol !== 'http:') {
  throw new Error('The deployment URL must use HTTP or HTTPS.');
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(path.join(output, 'certificates'), { recursive: true });

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
fs.writeFileSync(path.join(output, 'index.html'), html.replaceAll('__SITE__', site.origin));
fs.copyFileSync(path.join(root, 'portrait.jpg'), path.join(output, 'portrait.jpg'));
fs.copyFileSync(path.join(root, 'creator-avatar.jpeg'), path.join(output, 'creator-avatar.jpeg'));

for (const name of fs.readdirSync(certificates)) {
  if (/^[a-z0-9-]+\.png$/i.test(name)) {
    fs.copyFileSync(path.join(certificates, name), path.join(output, 'certificates', name));
  }
}

fs.writeFileSync(path.join(output, '_headers'), [
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: DENY',
  '  Referrer-Policy: same-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  ''
].join('\n'));

console.log(`Built static Netlify site at ${output}`);
