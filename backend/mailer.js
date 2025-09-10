async function sendNotificationEmail(contract, daysLeft, userEmail) {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail, // Теперь отправляем на email пользователя
            // ... остальной код без изменений
        };
        // ... остальной код
    }
}