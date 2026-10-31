const fs = require('fs');
let c = fs.readFileSync('index.html', 'utf8');
const idx1 = c.indexOf('<span class="brand-tagline"');
const idx2 = c.indexOf('<!-- Desktop Navigation Menu');
if (idx1 !== -1 && idx2 !== -1) {
  c = c.substring(0, idx1) + '<span class="brand-tagline" data-i18n="siteTagline">ಕರ್ನಾಟಕದ ೧೦ನೇ ಮತ್ತು ಪಿಯು ವಿದ್ಯಾರ್ಥಿಗಳ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿ</span>\n        </div>\n      </a>\n\n      ' + c.substring(idx2);
  fs.writeFileSync('index.html', c, 'utf8');
  console.log('Fixed index.html successfully!');
} else {
  console.error('Indices not found:', idx1, idx2);
}
