const { Pool } = require('pg');
require('dotenv').config(); // Загружаем переменные из .env

// Создаем подключение к базе данных используя данные из .env файла
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Экспортируем pool, чтобы использовать его в других файлах
module.exports = { pool };