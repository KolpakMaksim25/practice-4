const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('Welcome to Manual HTTP Router');
    }
});

server.listen(port);