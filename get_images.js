const http = require('http');

const urls = [
  'http://absglobal.org/events3.html',
  'http://absglobal.org/infrastructure.html',
  'http://absglobal.org/management.html',
  'http://absglobal.org/academic-director.html',
  'http://absglobal.org/founder-msg.html',
  'http://absglobal.org/achievement-2024.html'
];

urls.forEach(u => {
  http.get(u, res => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const imgs = [];
      const regex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
      let match;
      while ((match = regex.exec(data)) !== null) {
        const src = match[1];
        if (!src.includes('logon') && !src.includes('qrcode') && !src.includes('whitemonk') && !src.includes('edu.png')) {
          imgs.push(src);
        }
      }
      console.log('=== ' + u + ' (' + imgs.length + ' imgs) ===');
      console.log(imgs);
    });
  }).on('error', e => console.error(e.message));
});
