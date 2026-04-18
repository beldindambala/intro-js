// raw-server.js
const http = require ('http');
const server = http.createServer((req, res) => {
// req: incoming request
// res: Outgoing response

if(req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from Raw Node.js!'); 
} else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found :('); // Basic error
}
});

const PORT = 3000; 
server.listen(PORT, () => {
    console.log('Raw server running on http://localhost:${PORT}');
});