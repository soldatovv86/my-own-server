const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// 1. GET / — отдает HTML приветственную страницу
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. GET /about — отдает страницу "О нас" (простой текст или HTML)
app.get('/about', (req, res) => {
    res.send('<h1>О проекте</h1><p>Это бэкенд-приложение на Node.js и Express.</p>');
});

// 3. GET /api/time — возвращает JSON с текущим временем
app.get('/api/time', (req, res) => {
    const currentTime = new Date().toISOString();
    res.json({ time: currentTime });
});

// 4. GET /api/greeting?name=Sara — именное приветствие из query-параметров
app.get('/api/greeting', (req, res) => {
    // Получаем имя из запроса (если имени нет, используем "Гость")
    const name = req.query.name || 'Гость'; 
    res.send(`Hello, World! Welcome, ${name}!`);
});

// Запуск сервера
app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
});
