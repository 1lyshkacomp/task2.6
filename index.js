// index.js (или server.js)
const express = require('express');
const app = express();

// Использовать порт, предоставленный средой, или 3000 по умолчанию.
const PORT = process.env.PORT || 3000; 

// Эндпоинт Health Check
app.get('/healthz', (req, res) => {
    res.status(200).send('OK');
});

// Эндпоинт Random
app.get('/random', (req, res) => {
    const isSuccess = Math.random() < 0.5; // 50% шанс
    res.json({ result: isSuccess });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});