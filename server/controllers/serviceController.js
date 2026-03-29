const db = require('../db');

// GET ALL SERVICES
const getAllServices = (req, res) => {
    const query = `
        SELECT s.*, u.nom AS fournisseurNom 
        FROM services s
        JOIN fournisseurs f ON s.idFournisseur = f.idFournisseur
        JOIN users u ON f.idUser = u.idUser
    `;
db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.status(200).json(results);
    });
};





// GET ONE SERVICE
const getServiceById = (req, res) => {
    const { id } = req.params;
    const query = `
        SELECT s.*, u.nom AS fournisseurNom 
        FROM services s
        JOIN fournisseurs f ON s.idFournisseur = f.idFournisseur
        JOIN users u ON f.idUser = u.idUser
        WHERE s.idService = ?
    `;
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Service non trouvé' });
        res.status(200).json(results[0]);
    });
};

// GET SERVICES BY CATEGORY
const getServicesByCategory = (req, res) => {
    const { categorie } = req.params;
    const query = `
        SELECT s.*, u.nom AS fournisseurNom 
        FROM services s
        JOIN fournisseurs f ON s.idFournisseur = f.idFournisseur
        JOIN users u ON f.idUser = u.idUser
        WHERE s.categorie = ?
    `;
    db.query(query, [categorie], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.status(200).json(results);
    });
};

// CREATE SERVICE (fournisseur only)
const createService = (req, res) => {
    const { nom, description, categorie, prix, disponibilite, idFournisseur } = req.body;
    const idUser = req.user.idUser;
    const role = req.user.role;

    // If admin, use idFournisseur from body
    // If fournisseur, get their own idFournisseur
    if (role === 'admin') {
        if (!idFournisseur) {
            return res.status(400).json({ message: 'idFournisseur est requis pour admin' });
        }
        const insertQuery = `
            INSERT INTO services (idFournisseur, nom, description, categorie, prix, disponibilite)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        db.query(insertQuery, [idFournisseur, nom, description, categorie, prix, disponibilite ?? true], (err, result) => {
            if (err) return res.status(500).json({ message: 'Erreur création service' });
            res.status(201).json({
                message: 'Service créé avec succès ✅',
                idService: result.insertId
            });
        });
    } else {
        // Fournisseur creates their own service
        const getFournisseur = 'SELECT idFournisseur FROM fournisseurs WHERE idUser = ?';
        db.query(getFournisseur, [idUser], (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            if (results.length === 0) return res.status(404).json({ message: 'Fournisseur non trouvé' });

            const fournisseurId = results[0].idFournisseur;
            const insertQuery = `
                INSERT INTO services (idFournisseur, nom, description, categorie, prix, disponibilite)
                VALUES (?, ?, ?, ?, ?, ?)
            `;
            db.query(insertQuery, [fournisseurId, nom, description, categorie, prix, disponibilite ?? true], (err, result) => {
                if (err) return res.status(500).json({ message: 'Erreur création service' });
                res.status(201).json({
                    message: 'Service créé avec succès ✅',
                    idService: result.insertId
                });
            });
        });
    }
};
// UPDATE SERVICE (fournisseur only)
const updateService = (req, res) => {
    const { id } = req.params;
    const { nom, description, categorie, prix, disponibilite } = req.body;
    const idUser = req.user.idUser;

    // Verify fournisseur owns this service
    const checkOwner = `
        SELECT s.idService FROM services s
        JOIN fournisseurs f ON s.idFournisseur = f.idFournisseur
        WHERE s.idService = ? AND f.idUser = ?
    `;
    db.query(checkOwner, [id, idUser], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(403).json({ message: 'Non autorisé' });

        const updateQuery = `
            UPDATE services 
            SET nom = ?, description = ?, categorie = ?, prix = ?, disponibilite = ?
            WHERE idService = ?
        `;
        db.query(updateQuery, [nom, description, categorie, prix, disponibilite, id], (err) => {
            if (err) return res.status(500).json({ message: 'Erreur mise à jour' });
            res.status(200).json({ message: 'Service mis à jour ✅' });
        });
    });
};

// DELETE SERVICE (admin only)
const deleteService = (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM services WHERE idService = ?';
    db.query(query, [id], (err, result) => {
        if (err) return res.status(500).json({ message: 'Erreur suppression' });
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Service non trouvé' });
        res.status(200).json({ message: 'Service supprimé ✅' });
    });
};

module.exports = { 
    getAllServices, 
    getServiceById, 
    getServicesByCategory,
    createService, 
    updateService, 
    deleteService 
};