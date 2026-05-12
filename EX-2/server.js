// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if(method ==='GET'){
        res.writeHead(200, { 'Content-Type': 'text/html' });
        switch(url){
            case '/':
                return res.end(`
                <html>
                    <head><title>Home</title></head>
                    <body>
                        <h1>Welcome to the Home Page</h1>
                        <p>This is a simple Node.js server.</p>
                    </body>
                </html>
                `);
                break;
            case '/about':
                return res.end(
                `<html>
                    <head><title>about</title></head>
                    <body>
                        <p>About us: at CADT, we love node.js!</p>
                    </body>
                </html>`);
                break;
            case '/contact-us':

                return res.end(
                `<html>
                    <head><title>contact-us</title></head>
                    <body>
                        <p>You can reach us vai email…!</p>
                    </body>
                </html>`
                );
                break;
            case '/products':
                return res.end(
                `<html>
                    <head><title>products</title></head>
                    <body>
                        <p>Buy one get one… </p>
                    </body>
                </html>`
                );
                break;
            case '/projects':
                return res.end(
                    `<html>
                        <head><title>projects</title></head>
                        <body>
                            <p>Here are our awesome projects</p>
                        </body>
                    </html>`
                );
                break;
            default:
                return res.end('404 Not Found');
                break;
    }

        }
    }
);

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
