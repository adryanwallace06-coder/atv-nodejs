const qrcode = require('qrcode-terminal');

console.log('\n  Olá! Meu nome é Adryan');
console.log('  Esse é o meu QR Code do Linkedin para vocês se conectarem comigo! \n');

console.log('Qrcode do meu Linkedin');
qrcode.generate('https://www.linkedin.com/in/adryanwallace/');

console.log('\nVersão pequena:');
qrcode.generate('https://www.npmjs.com/package/qrcode-terminal', { small: true });
