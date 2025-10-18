// Minimal static file server for local testing
// Usage: node tools/serve.js [port]
const http = require('http');
const fs = require('fs');
const path = require('path');
const port = parseInt(process.argv[2], 10) || 8000;
const host = '127.0.0.1';

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const map = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.json':'application/json' };
  const contentType = map[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

http.createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    
    // Enhanced path sanitization to prevent traversal attacks
    if (urlPath.includes('..') || urlPath.includes('\\') || urlPath.includes('%2e%2e') || urlPath.includes('%5c')) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    
    const sanitizedPath = urlPath.replace(/[^a-zA-Z0-9\/_.-]/g, '');
    const workingDir = path.resolve(process.cwd());
    let filePath = path.resolve(path.join(workingDir, sanitizedPath));
    
    // Strict directory traversal prevention
    if (!filePath.startsWith(workingDir + path.sep) && filePath !== workingDir) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    
    if (filePath.endsWith(path.sep)) filePath = path.join(filePath, 'index.html');
    fs.stat(filePath, (err, stats) => {
      if (err) { res.writeHead(404); res.end('Not found'); return; }
      if (stats.isDirectory()) filePath = path.join(filePath, 'index.html');
      sendFile(res, filePath);
    });
  } catch (e) { res.writeHead(500); res.end('Server error'); }
}).listen(port, host, () => console.log(`Serving ${process.cwd()} at http://${host}:${port}/`));
