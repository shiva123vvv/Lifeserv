const http = require('http');
const PORT = process.env.PORT || 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: 'serveconnect2', status: 'ok' }));
});

server.listen(PORT, () => {
  console.log(`serveconnect2 running on port ${PORT}`);
});