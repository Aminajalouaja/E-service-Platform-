const express = require('express');
const router = express.Router();
const db = require('../db');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// GET ALL USERS (admin only)
router.get('/', verifyToken, verifyRole('admin'), (req, res) => {
    const query = 'SELECT idUser, nom, email, role, createdAt FROM users';
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.status(200).json(results);
    });
});

// GET ALL FOURNISSEURS (admin only)
router.get('/fournisseurs', verifyToken, verifyRole('admin'), (req, res) => {
    const query = `
        SELECT f.idFournisseur, u.nom, u.email, f.specialite
        FROM fournisseurs f
        JOIN users u ON f.idUser = u.idUser
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.status(200).json(results);
    });
});

module.exports = router;