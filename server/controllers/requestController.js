const db = require('../db');
const createNotification = require('../utils/notify');

// GET ALL REQUESTS (admin only)
const getAllRequests = (req, res) => {
    const query = `
        SELECT sr.*, 
            u1.nom AS clientNom, 
            u2.nom AS fournisseurNom,
            s.nom AS serviceNom
        FROM service_requests sr
        JOIN clients c ON sr.idClient = c.idClient
        JOIN users u1 ON c.idUser = u1.idUser
        JOIN fournisseurs f ON sr.idFournisseur = f.idFournisseur
        JOIN users u2 ON f.idUser = u2.idUser
        JOIN services s ON sr.idService = s.idService
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        res.status(200).json(results);
    });
};

// GET MY REQUESTS (client)
const getMyRequests = (req, res) => {
    const idUser = req.user.idUser;
    db.query('SELECT idClient FROM clients WHERE idUser = ?', [idUser], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Client non trouvé' });
        const idClient = results[0].idClient;
        const query = `
            SELECT sr.*, 
                s.nom AS serviceNom,
                s.prix AS servicePrix,
                u.nom AS fournisseurNom
            FROM service_requests sr
            JOIN services s ON sr.idService = s.idService
            JOIN fournisseurs f ON sr.idFournisseur = f.idFournisseur
            JOIN users u ON f.idUser = u.idUser
            WHERE sr.idClient = ?
            ORDER BY sr.dateCreation DESC
        `;
        db.query(query, [idClient], (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            res.status(200).json(results);
        });
    });
};

// GET REQUESTS FOR FOURNISSEUR
const getFournisseurRequests = (req, res) => {
    const idUser = req.user.idUser;
    db.query('SELECT idFournisseur FROM fournisseurs WHERE idUser = ?', [idUser], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Fournisseur non trouvé' });
        const idFournisseur = results[0].idFournisseur;
        const query = `
            SELECT sr.*, 
                s.nom AS serviceNom,
                s.prix AS servicePrix,
                u.nom AS clientNom
            FROM service_requests sr
            JOIN services s ON sr.idService = s.idService
            JOIN clients c ON sr.idClient = c.idClient
            JOIN users u ON c.idUser = u.idUser
            WHERE sr.idFournisseur = ?
            ORDER BY sr.dateCreation DESC
        `;
        db.query(query, [idFournisseur], (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            res.status(200).json(results);
        });
    });
};

// GET ONE REQUEST
const getRequestById = (req, res) => {
    const { id } = req.params;
    const query = `
        SELECT sr.*, 
            u1.nom AS clientNom,
            u2.nom AS fournisseurNom,
            s.nom AS serviceNom,
            s.prix AS servicePrix
        FROM service_requests sr
        JOIN clients c ON sr.idClient = c.idClient
        JOIN users u1 ON c.idUser = u1.idUser
        JOIN fournisseurs f ON sr.idFournisseur = f.idFournisseur
        JOIN users u2 ON f.idUser = u2.idUser
        JOIN services s ON sr.idService = s.idService
        WHERE sr.idRequest = ?
    `;
    db.query(query, [id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Demande non trouvée' });
        res.status(200).json(results[0]);
    });
};

// CREATE REQUEST (client only)
const createRequest = (req, res) => {
    const idService = Number(req.body.idService);
    const description = req.body.description;
    const idUser = req.user.idUser;

    if (!idService || isNaN(idService)) {
        return res.status(400).json({ message: 'idService invalide' });
    }
    if (!description) {
        return res.status(400).json({ message: 'description requise' });
    }

    // Step 1: get client
    db.query('SELECT idClient FROM clients WHERE idUser = ?', [idUser], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(404).json({ message: 'Client non trouvé' });

        const idClient = results[0].idClient;

        // Step 2: get service + fournisseur info + client name
        const serviceQuery = `
            SELECT s.idFournisseur, s.nom AS serviceNom,
                   f.idUser AS fournisseurIdUser,
                   u_client.nom AS clientNom
            FROM services s
            JOIN fournisseurs f ON s.idFournisseur = f.idFournisseur
            JOIN clients c ON c.idClient = ?
            JOIN users u_client ON c.idUser = u_client.idUser
            WHERE s.idService = ?
        `;
        db.query(serviceQuery, [idClient, idService], (err, results) => {
            if (err) return res.status(500).json({ message: 'Erreur serveur' });
            if (results.length === 0) return res.status(404).json({ message: 'Service non trouvé' });

            const { idFournisseur, serviceNom, fournisseurIdUser, clientNom } = results[0];

            // Step 3: insert request
            const sql = `
                INSERT INTO service_requests 
                (idClient, idService, idFournisseur, description, statut)
                VALUES (?, ?, ?, ?, 'en_attente')
            `;
            db.query(sql, [idClient, idService, idFournisseur, description], (err, result) => {
                if (err) return res.status(500).json({ message: 'Erreur création demande' });

                // ✅ Notify fournisseur about new request
                createNotification(
                    fournisseurIdUser,
                    `📋 Nouvelle demande de ${clientNom} pour "${serviceNom}"`,
                    'request'
                );

                res.status(201).json({
                    message: 'Demande créée avec succès ✅',
                    idRequest: result.insertId
                });
            });
        });
    });
};

// UPDATE REQUEST STATUS (fournisseur only)
const updateRequestStatus = (req, res) => {
    const { id } = req.params;
    const { statut } = req.body;
    const idUser = req.user.idUser;

    const validStatuts = ['en_attente', 'acceptee', 'refusee', 'terminee'];
    if (!validStatuts.includes(statut)) {
        return res.status(400).json({ message: 'Statut invalide' });
    }

    // Get all needed info in one query
    const getDetails = `
        SELECT sr.idRequest,
               s.nom AS serviceNom,
               u_client.idUser AS clientIdUser,
               u_fournisseur.nom AS fournisseurNom
        FROM service_requests sr
        JOIN fournisseurs f ON sr.idFournisseur = f.idFournisseur
        JOIN users u_fournisseur ON f.idUser = u_fournisseur.idUser
        JOIN clients c ON sr.idClient = c.idClient
        JOIN users u_client ON c.idUser = u_client.idUser
        JOIN services s ON sr.idService = s.idService
        WHERE sr.idRequest = ? AND f.idUser = ?
    `;
    db.query(getDetails, [id, idUser], (err, results) => {
        if (err) return res.status(500).json({ message: 'Erreur serveur' });
        if (results.length === 0) return res.status(403).json({ message: 'Non autorisé' });

        const { clientIdUser, serviceNom, fournisseurNom } = results[0];
        const dateResolution = statut === 'terminee' ? new Date() : null;

        db.query(
            'UPDATE service_requests SET statut = ?, dateResolution = ? WHERE idRequest = ?',
            [statut, dateResolution, id],
            (err) => {
                if (err) return res.status(500).json({ message: 'Erreur mise à jour' });

                // ✅ Notify client based on new status
                const messages = {
                    acceptee: `✅ Votre demande pour "${serviceNom}" a été acceptée par ${fournisseurNom}`,
                    refusee:  `❌ Votre demande pour "${serviceNom}" a été refusée`,
                    terminee: `🏁 Votre demande pour "${serviceNom}" est terminée. Une facture va être générée.`,
                };

                if (messages[statut]) {
                    createNotification(clientIdUser, messages[statut], 'status');
                }

                res.status(200).json({ message: `Statut mis à jour: ${statut} ✅` });
            }
        );
    });
};

module.exports = {
    getAllRequests,
    getMyRequests,
    getFournisseurRequests,
    getRequestById,
    createRequest,
    updateRequestStatus
};