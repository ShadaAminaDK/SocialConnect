const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, 'data', 'SocialConnect.json');

app.post('/api/data', (req, res) => {
    const {content, author, tags} = req.body;
    if (!content || !author) {
        return res.status(400).json({error: 'Content and author are required'});
    }
    const newEntry = {
        id : Date.now(),
        content,
        author,
        status: 'published',
        createdAt: new Date().toISOString(),
        likes: 0,
        tags: Array.isArray(tags) ? tags : []
    }
    posts.push(newEntry);
    fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));
    res.status(201).json(newEntry);
});

app.get('/api/data', (req, res) => {
    res.json(posts);
}); 
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// Load existing data
let posts = [];
if (fs.existsSync(filePath)) {
    const data = fs.readFileSync(filePath);
    posts = JSON.parse(data);
}
else {
    fs.mkdirSync(path.dirname(filePath), {recursive: true});
    fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));
}

app.get('/', (req, res) => {
    res.send('Welcome to the SocialConnect API');
});