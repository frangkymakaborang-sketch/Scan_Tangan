const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const files = [
  'premium_panda_ar_1776744848696.png',
  'premium_owl_ar_1776744882442.png',
  'premium_penguin_ar_1776744900736.png',
  'premium_cow_ar_1776744917960.png',
  'premium_toucan_ar_1776744988595.png',
  'premium_squirrel_ar_1776745005606.png'
];
files.forEach(f => {
  if (fs.existsSync(f)) {
    const b64 = fs.readFileSync(f, 'base64');
    const dataUri = 'data:image/png;base64,' + b64;
    // Replace the exact filename string with the data URI
    html = html.replace("'" + f + "'", "'" + dataUri + "'");
  }
});
fs.writeFileSync('index.html', html);
console.log('Base64 injected!');
