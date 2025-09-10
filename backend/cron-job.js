// В функции checkExpiringContracts измените запрос:
const result = await pool.query(`
    SELECT c.*, u.email, u.name 
    FROM contracts c
    JOIN users u ON c.user_id = u.id
    WHERE c.enddate BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '7 days'
    AND c.enddate >= CURRENT_DATE
    ORDER BY c.enddate ASC
`);

// И в отправке email:
await sendNotificationEmail(contract, daysLeft, contract.email);