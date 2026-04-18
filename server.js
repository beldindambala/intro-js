require('dotenv').config();

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('My Week 2 API!');
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'mm.html'));
});

app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Missing Fields' });
    }

    console.log(req.body);

    res.status(201).json({
        message: `hello: ${name}!`
    });
});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    console.log(id);
    res.send(id);
});

app.get('/search', (req, res) => {
    const query = req.query;
    console.log(`User ${JSON.stringify(query)} profile`);
    res.send(query);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
