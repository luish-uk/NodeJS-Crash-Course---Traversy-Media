import http from 'http'; //Included with NodeJS
import fs from 'fs/promises';
import url from 'url';
import path from 'path';

const PORT = process.env.PORT;

// Get current path
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


console.log(__filename);
console.log(__dirname);
/*OUTPUT: 
/home/diego/code/courses/nodeJSCC/server.js
/home/diego/code/courses/nodeJSCC
*/

const server = http.createServer(async (req, res) => { //requests and response
    try {
        // Check if GET request
        if (req.method === 'GET') {
            let filePath;
            if (req.url === '/') {
                filePath = path.join(__dirname, 'public', 'index.html');
            } else if (req.url === '/about') {
                filePath = path.join(__dirname, 'public', 'about.html');
            } else {
                throw new Error('Not Found');
            }

            const data = await fs.readFile(filePath);
            res.setHeader('Content-Type', 'text/html');
            res.write(data);
            res.end();
        } else {
            throw new Error('Method not allowed');
        }
    } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server Error');
    }
});


server.listen(PORT, () => {
    console.log(`Sever running on port ${PORT}`);
});

