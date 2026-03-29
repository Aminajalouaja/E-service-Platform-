const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const db = require('../db');

// GET my notifications
router.get('/', verifyToken, (req, res) => {
    const idUser = req.user.idUser;
    db.query(
        'SELECT * FROM notifications WHERE idUser = ? ORDER BY createdAt DESC LIMIT 20',
        [idUser],
        (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            res.json(results);
        }
    );
});

// GET unread count
router.get('/unread-count', verifyToken, (req, res) => {
    const idUser = req.user.idUser;
    db.query(
        'SELECT COUNT(*) as count FROM notifications WHERE idUser = ? AND isRead = 0',
        [idUser],
        (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            res.json({ count: results[0].count });
        }
    );
});

// MARK all as read
router.put('/mark-read', verifyToken, (req, res) => {
    const idUser = req.user.idUser;
    db.query(
        'UPDATE notifications SET isRead = 1 WHERE idUser = ?',
        [idUser],
        (err) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            res.json({ message: 'Marked as read' });
        }
    );
});

// DELETE all notifications
router.delete('/', verifyToken, (req, res) => {
    const idUser = req.user.idUser;
    db.query('DELETE FROM notifications WHERE idUser = ?', [idUser], (err) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.json({ message: 'Cleared' });
    });
});

module.exports = router;