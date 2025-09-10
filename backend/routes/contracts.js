const express = require('express');
const router = express.Router();
const { pool } = require('../db');
const authMiddleware = require('../middleware/auth'); // ← Исправленный импорт

// GET /api/contracts - получить все контракты ТЕКУЩЕГО пользователя
router.get('/', authMiddleware.auth, async (req, res) => { // ← Исправлено здесь
    try {
        const allContracts = await pool.query(
            'SELECT * FROM contracts WHERE user_id = $1 ORDER BY enddate ASC',
            [req.user.id]
        );
        res.json(allContracts.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера' }); // Лучше возвращать JSON
    }
});

// POST /api/contracts - создать новый контракт для ТЕКУЩЕГО пользователя
router.post('/', authMiddleware.auth, async (req, res) => { // ← И здесь
    try {
        const { companyname, contractnumber, startdate, enddate, comments, manager } = req.body;

        const newContract = await pool.query(
            `INSERT INTO contracts (companyname, contractnumber, startdate, enddate, comments, manager, user_id) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) 
             RETURNING *`,
            [companyname, contractnumber, startdate, enddate, comments, manager, req.user.id]
        );

        res.json(newContract.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Ошибка сервера' }); // И здесь
    }
});

module.exports = router;