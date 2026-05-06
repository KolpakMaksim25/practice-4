const http = require('http');
const url = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);


    if (req.method === 'GET' && parsedUrl.pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('OK');
    }

    if (req.method === 'GET' && parsedUrl.pathname === '/time') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ now: new Date().toISOString() }));
    }

    if (req.method === 'GET' && parsedUrl.pathname === '/echo') {
        const msg = parsedUrl.query.msg || '';
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end(msg);
    }

    if (req.method === 'GET' && parsedUrl.pathname === '/sum') {
        const a = Number(parsedUrl.query.a);
        const b = Number(parsedUrl.query.b);

        if (isNaN(a) || isNaN(b)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: "Invalid numbers" }));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ sum: a + b }));
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(port);