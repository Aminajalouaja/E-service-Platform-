const db = require('../db');
const createNotification = require('../utils/notify');

// GET ALL FACTURES (admin only)
const getAllFactures = (req, res) => {
    const query = `
        SELECT f.*, 
            u.nom AS clientNom,
            s.nom AS serviceNom,
            sr.statut AS requestStatut
        FROM factures f
        JOIN clients c ON f.idClient = c.idClient
        JOIN users u ON c.idUser = u.idUser
        JOIN service_requests sr ON f.idRequest = sr.idRequest
        JOIN services s ON sr.idService = s.idService
        ORDER BY f.dateEmission DESC
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.status(200).json(results);
    });
};

// GET MY FACTURES (client only)
const getMyFactures = (req, res) => {
    const idUser = req.user.idUser;

    db.query('SELECT idClient FROM clients WHERE idUser = ?', [idUser], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Client non trouvé' });

        const idClient = results[0].idClient;

        const query = `
            SELECT f.*,
                s.nom AS serviceNom,
                s.prix AS servicePrix
            FROM factures f
            JOIN service_requests sr ON f.idRequest = sr.idRequest
            JOIN services s ON sr.idService = s.idService
            WHERE f.idClient = ?
            ORDER BY f.dateEmission DESC
        `;
        db.query(query, [idClient], (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            res.status(200).json(results);
        });
    });
};

// GET ONE FACTURE
const getFactureById = (req, res) => {
    const { id } = req.params;

    const query = `
        SELECT f.*,
            u.nom AS clientNom,
            s.nom AS serviceNom,
            s.prix AS servicePrix
        FROM factures f
        JOIN clients c ON f.idClient = c.idClient
        JOIN users u ON c.idUser = u.idUser
        JOIN service_requests sr ON f.idRequest = sr.idRequest
        JOIN services s ON sr.idService = s.idService
        WHERE f.idFacture = ?
    `;
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Facture non trouvée' });
        res.status(200).json(results[0]);
    });
};

// GENERATE FACTURE (admin only)
const generateFacture = (req, res) => {
    const { idRequest, montant, dateEcheance } = req.body;

    if (!idRequest || !montant) {
        return res.status(400).json({ message: 'idRequest et montant sont requis' });
    }

    // Get request details
    db.query('SELECT * FROM service_requests WHERE idRequest = ?', [idRequest], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Demande non trouvée' });

        const request = results[0];

        // Check if facture already exists for this request
        db.query('SELECT idFacture FROM factures WHERE idRequest = ?', [idRequest], (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            if (results.length > 0) return res.status(400).json({ message: 'Facture déjà générée pour cette demande' });

            const sql = `
                INSERT INTO factures (idClient, idRequest, montant, dateEcheance, statut)
                VALUES (?, ?, ?, ?, 'impayee')
            `;
            db.query(sql, [request.idClient, idRequest, montant, dateEcheance || null], (err, result) => {
                if (err) return res.status(500).json({ message: 'Erreur génération facture' });
                res.status(201).json({
                    message: 'Facture générée avec succès ✅',
                    idFacture: result.insertId
                });
            });
        });
    });
};



// UPDATE FACTURE STATUS
const updateFactureStatut = (req, res) => {
    const { id } = req.params;
    const { statut } = req.body;

    const validStatuts = ['impayee', 'payee', 'annulee'];
    if (!validStatuts.includes(statut)) {
        return res.status(400).json({ message: 'Statut invalide' });
    }

    db.query('UPDATE factures SET statut = ? WHERE idFacture = ?', [statut, id], (err, result) => {
        if (err) return res.status(500).json({ message: 'Erreur mise à jour' });
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Facture non trouvée' });
        res.status(200).json({ message: `Facture mise à jour: ${statut} ✅` });
    });
};

module.exports = {
    getAllFactures,
    getMyFactures,
    getFactureById,
    generateFacture,
    updateFactureStatut
};