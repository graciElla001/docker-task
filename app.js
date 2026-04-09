const express = require('express');
const app = express();
const PORT = 3000;

// Endpoint 1
app.get('/', (req, res) => {
    res.send('Hello, this is the home endpoint!');
});

// Endpoint 2
app.get('/about', (req, res) => {
    res.send('This is the about endpoint!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});