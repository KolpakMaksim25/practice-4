const http = require('http');
const url = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url.startsWith('/sum')) {

        const parsedUrl = url.parse(req.url, true);
        const a = Number(parsedUrl.query.a);
        const b = Number(parsedUrl.query.b);

        
        if (isNaN(a) || isNaN(b)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: "Invalid numbers" }));
        }

        const sum = a + b;

        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ sum }));
    }

    res.writeHead(404);
    res.end();
});

server.listen(port);