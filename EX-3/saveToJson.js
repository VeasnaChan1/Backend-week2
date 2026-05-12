// server.js
const fs = require('fs').promises;
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if (url === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('Welcome to the Home Page');
    }

    if (url === '/contact' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <form method="POST" action="/contact">
            <input type="text" name="name" placeholder="Your name" />
            <button type="submit">Submit</button>
          </form>
        `);
        return;
    }

    if (url === '/contact' && method === 'POST') {
        // Implement form submission handling
        let input='';
        req.on('data', chunk => {
            input+=chunk.toString();
        });
        req.on('end', async ()=>{
            const param =new URLSearchParams(input);
            const name = param.get('name');
            if(name===''){
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                res.end('"Please enter your name before submitting!"');
                return;
            }
            console.log('Name:', name);         
            try {
                // Read existing submissions
                let submissions = [];
                try {
                    const data = await fs.readFile('./submissions.json', 'utf8');
                    submissions = JSON.parse(data);
                } catch (err) {
                    // File doesn't exist or is empty, start with empty array
                    submissions = [];
                }
                // Add new submission
                submissions.push({
                    name: name,
                });     
                // Write to JSON file
                await fs.writeFile('./submissions.json', JSON.stringify(submissions, null, 2), 'utf8');
                
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(
                    `<h1>Thank you, ${name}!</h1>
                    <p>Your submission was received!</p>`);
            } catch (err) {
                console.error('Error saving submission:', err);
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error processing submission');
            }
        });
        return;
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000/contact');
});
