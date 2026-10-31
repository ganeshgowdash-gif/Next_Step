const fs = require('fs');
const app = fs.readFileSync('js/app.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const i18n = fs.readFileSync('js/i18n.js', 'utf8');

// Load i18n translations
const fn = new Function(i18n + '; return translations;');
const translations = fn();

const appKeys = [...app.matchAll(/getTranslation\(['"]([^'"]+)['"]\)/g)].map(m => m[1]);
const htmlKeys = [...html.matchAll(/data-i18n=['"]([^'"]+)['"]\)/g)].map(m => m[1]);
const allKeys = [...new Set([...appKeys, ...htmlKeys])];

const missingEn = [];
const missingKn = [];

allKeys.forEach(k => {
  if (!translations.en[k]) missingEn.push(k);
  if (!translations.kn[k]) missingKn.push(k);
});

console.log('Total unique keys checked:', allKeys.length);
console.log('Missing in EN:', missingEn);
console.log('Missing in KN:', missingKn);
