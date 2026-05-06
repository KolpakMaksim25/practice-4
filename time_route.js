const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/time') {
        res.writeHead(200, { 'Content-Type': 'application/json' });

        const response = {
            now: new Date().toISOString()
        };

        return res.end(JSON.stringify(response));
    }

 
    res.writeHead(404);
    res.end();
});

server.listen(port);