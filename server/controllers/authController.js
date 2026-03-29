const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// REGISTER
const register = (req, res) => {
    const { nom, email, motDePasse, role, telephone, adresse, specialite } = req.body;

    // Check if email already exists
    const checkEmail = 'SELECT * FROM users WHERE email = ?';
    db.query(checkEmail, [email], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length > 0) return res.status(400).json({ message: 'Email déjà utilisé' });

        // Hash password
        const hashedPassword = bcrypt.hashSync(motDePasse, 10);

        // Insert into users
        const insertUser = 'INSERT INTO users (nom, email, motDePasse, role) VALUES (?, ?, ?, ?)';
        db.query(insertUser, [nom, email, hashedPassword, role], (err, result) => {
            if (err) return res.status(500).json({ message: 'Erreur lors de la création' });

            const userId = result.insertId;

            // Insert into clients or fournisseurs based on role
            if (role === 'client') {
                const insertClient = 'INSERT INTO clients (idUser, telephone, adresse) VALUES (?, ?, ?)';
                db.query(insertClient, [userId, telephone, adresse], (err) => {
                    if (err) return res.status(500).json({ message: 'Erreur création client' });
                    return res.status(201).json({ message: 'Client créé avec succès ✅' });
                });
            } else if (role === 'fournisseur') {
                const insertFournisseur = 'INSERT INTO fournisseurs (idUser, specialite) VALUES (?, ?)';
                db.query(insertFournisseur, [userId, specialite], (err) => {
                    if (err) return res.status(500).json({ message: 'Erreur création fournisseur' });
                    return res.status(201).json({ message: 'Fournisseur créé avec succès ✅' });
                });
            } else {
                return res.status(201).json({ message: 'Admin créé avec succès ✅' });
            }
        });
    });
};

// LOGIN
const login = (req, res) => {
    const { email, motDePasse } = req.body;

    // Find user by email
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Utilisateur non trouvé' });

        const user = results[0];

        // Check password
        const isMatch = bcrypt.compareSync(motDePasse, user.motDePasse);
        if (!isMatch) return res.status(401).json({ message: 'Mot de passe incorrect' });

        // Generate JWT token
        const token = jwt.sign(
            { idUser: user.idUser, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            message: 'Connexion réussie ✅',
            token,
            user: {
                idUser: user.idUser,
                nom: user.nom,
                email: user.email,
                role: user.role
            }
        });
    });
};

module.exports = { register, login };