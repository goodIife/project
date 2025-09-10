require('dotenv').config(); // Загружаем переменные окружения из .env
const express = require('express');
const cors = require('cors');

const app = express(); // Создаем приложение Express
const PORT = process.env.PORT || 3001; // Порт из .env или 3001 по умолчанию

// Middleware (Промежуточное ПО)
app.use(cors()); // Разрешаем запросы с других доменов (для фронтенда)
app.use(express.json()); // Позволяем серверу понимать JSON из запросов

// Подключаем роуты (все пути, начинающиеся с /api/contracts, будут обрабатываться здесь)
app.use('/api/contracts', require('./routes/contracts'));

// Простой тестовый route для проверки, что сервер работает
app.get('/api/test', (req, res) => {
    res.json({ message: 'Сервер работает! ✅' });
});

// Запускаем сервер
app.listen(PORT, () => {
    console.log(`✅ Сервер запущен на порту ${PORT}`);
});
// Подключаем роуты аутентификации
app.use('/api/auth', require('./routes/auth'));

// Подключаем роуты контрактов (должно быть ПОСЛЕ auth)
app.use('/api/contracts', require('./routes/contracts'));