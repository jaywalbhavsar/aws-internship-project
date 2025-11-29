const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer(function (req, res) {

    if (req.url === '/' || req.url === '/index.html') {
        const html = fs.readFileSync('index.html');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);

    } else if (req.url === '/gallery') {
        const html = fs.readFileSync('gallery.html');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);

    } else if (req.url === '/style.css') {
        const css = fs.readFileSync('style.css');
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(css);

    } else if (req.url.startsWith('/images/')) {
        const imagePath = path.join(__dirname, req.url);
        const ext = path.extname(req.url).toLowerCase();

        if (fs.existsSync(imagePath)) {
            const image = fs.readFileSync(imagePath);

            const mime = {
                '.jpg': 'image/jpeg',
                '.jpeg': 'image/jpeg',
                '.png': 'image/png',
                '.gif': 'image/gif'
            };

            res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
            res.end(image);
        } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end("Image not found");
        }

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not found');
    }
});

// IMPORTANT FOR DEPLOYMENT ON RENDER/HEROKU:
const PORT = process.env.PORT || 3000;
server.listen(PORT, function () {
    console.log("Server running on port " + PORT);
});
