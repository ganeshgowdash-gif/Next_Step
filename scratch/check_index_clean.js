const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');

let found = false;
lines.forEach((line, idx) => {
  if (line.includes('>r:') || line.includes('">r:') || (line.includes('border-top:') && !line.includes('<'))) {
    console.log(`Found issue at line ${idx + 1}: ${line}`);
    found = true;
  }
});

if (!found) {
  console.log('No stray markup fragments found in index.html! File is clean.');
}

