const http = require('http');
const url = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url.startsWith('/echo')) {

        const parsedUrl = url.parse(req.url, true);
        const msg = parsedUrl.query.msg || '';

        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end(msg);
    }

    res.writeHead(404);
    res.end();
});

server.listen(port);