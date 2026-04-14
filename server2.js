/*
Simple api requests 
*/

import { createServer } from 'http';
const PORT = process.env.PORT;

const users = [
    {id: 1, name: 'John Doe'},
    {id: 2, name: 'Jane Doe'},
    {id: 3, name: 'Jim Doe'},
]

// Middle ware is modules/functions that have access to the req and res objects as they sit in the middle of them, therefore you can make changes to the req and res objects. Lot's of the time it's used for things like verification. 

//Implementation of middleware: logger middleware - logs url and method when a req is made 
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
    /* OUTPUT:
        GET /api/users/1
    */
}

//JSON middleware 
const jsonMiddleware = (req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    next();
}

//Implementing route handler function for GET /api/users
const getUsersHandler = (req, res) => {
    res.write(JSON.stringify(users));
    res.end();
}

// route handler for GET /api/users/:id
const getUserByIDHandler = (req, res) => {
    const id = req.url.split('/')[3];
    const user = users.find((user) => user.id === parseInt(id));

    if (user) {
        res.write(JSON.stringify(user));
    } else {
        res.statusCode = 404;
        res.write(JSON.stringify({ message: 'User not found'}));
    }
    res.end();
}

//Route handler for POST /api/users - creates new users 
const createUserHandler = (req, res) => {
    let body = '';
    //listen for data 
    req.on('data', (chunk) => {
        body += chunk.toString();
    });
    req.on('end', () => {
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.statusCode = 201;
        res.write(JSON.stringify(newUser));
        res.end();
    })
}


//Not found handler 
const notFoundHandler = (req, res) => {
    res.statusCode = 404;
    res.write(JSON.stringify({ message: 'Route not found'} ));
    res.end();
}


const server = createServer((req, res) => {
    logger(req, res, () => {
        jsonMiddleware(req, res, () => {
            if (req.url === '/api/users' && req.method === 'GET') {
                getUsersHandler(req, res);

            } else if (req.url.match(/\api\/users\/([0-9]+)/) && req.method === 'GET') {
                getUserByIDHandler(req, res);
            }  else if (req.url === '/api/users' && req.method === 'POST') {
                createUserHandler(req, res);
            } else {
                notFoundHandler(req, res);
            }
        })
    });
});


server.listen(PORT, () => {
    console.log(`Sever running on port ${PORT}`);
});

