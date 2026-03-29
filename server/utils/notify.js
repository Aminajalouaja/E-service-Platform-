const db = require('../db');

const createNotification = (idUser, message, type = 'info') => {
    db.query(
        'INSERT INTO notifications (idUser, message, type) VALUES (?, ?, ?)',
        [idUser, message, type],
        (err) => { if (err) console.error('Notification error:', err); }
    );
};

module.exports = createNotification;