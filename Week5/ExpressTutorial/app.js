// Import the Express framework
const express = require('express');
// Create an Express application
const app = express();

// Middleware: log every request (method, url and query)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    console.log('Request Query:', req.query);
    next(); // Pass control to the next middleware or route handler
});

app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

app.get('/hello', (req, res) => {
    res.send('Hello!');
});

// ---------------------------------------------------
// Route: Get a user by ID
// Example URL: http://localhost:3000/user/101
// ---------------------------------------------------
app.get('/user/:id', (req, res) => {
    res.send(`User ID: ${req.params.id}`);
});

// ---------------------------------------------------
// Route: Create a new post (demonstration route)
// Example URL: http://localhost:3000/new
// ---------------------------------------------------
app.get('/new', (req, res) => {
    res.send('New Post');
});

// ---------------------------------------------------
// Route: Edit a post by ID
// Example URL: http://localhost:3000/edit/5
// ---------------------------------------------------
app.get('/edit/:id', (req, res) => {
    res.send(`Edit Post ${req.params.id}`);
});

// ---------------------------------------------------
// Route: Display Country, State, and City
// Example URL:
// http://localhost:3000/country/UK/state/England/city/London
// ---------------------------------------------------
app.get('/country/:country/state/:state/city/:city', (req, res) => {
    const { country, state, city } = req.params;
    res.json({
        country,
        state,
        city
    });
});

// HTTP status code and headers
app.get('/notfound', (req, res) => {
    res.status(404).send('Resource not found');
});

app.get('/headers', (req, res) => {
    res
        .status(200)
        .set('Content-Type', 'text/plain; charset=utf-8')
        .set('X-Custom-Message', 'Custom response header')
        .send('HTTP header example');
});

// Sending HTML and JSON
app.get('/html', (req, res) => {
    res.type('html');
    res.send('<h2>Welcome to Express - Dinesh Gharti (3215166)</h2>');
});

app.get('/json', (req, res) => {
    res.json({
        message: 'This is a JSON response'
    });
});

// Content negotiation with res.format()
app.get('/format', (req, res) => {
    res.format({
        'text/plain': () => {
            res.send('Plain text response');
        },
        'text/html': () => {
            res.send('<h2>Welcome</h2>');
        },
        'application/json': () => {
            res.json({ message: 'Welcome' });
        },
        default: () => {
            res.status(406).send('Not Acceptable');
        }
    });
});

// Define the application port
const PORT = process.env.PORT || 3000;
// Start the web server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
