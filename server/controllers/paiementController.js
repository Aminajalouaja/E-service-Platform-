// controllers/paiementController.js
const db = require('../db').promise(); // ✅ use promise wrapper
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const createNotification = require('../utils/notify');

// CREATE PAYMENT INTENT
const createPaymentIntent = async (req, res) => {
    const { idFacture } = req.body;
    const idUser = req.user.idUser;

    try {
        // Get client ID
        const [clientRows] = await db.query('SELECT idClient FROM clients WHERE idUser = ?', [idUser]);
        if (clientRows.length === 0) return res.status(404).json({ message: 'Client non trouvé' });

        const idClient = clientRows[0].idClient;

        // Get facture
        const [factureRows] = await db.query('SELECT * FROM factures WHERE idFacture = ? AND idClient = ?', [idFacture, idClient]);
        if (factureRows.length === 0) return res.status(404).json({ message: 'Facture non trouvée' });

        const facture = factureRows[0];
        if (facture.statut === 'payee') return res.status(400).json({ message: 'Facture déjà payée' });

        // Create Stripe PaymentIntent
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(facture.montant * 100),
            currency: 'mad',
            metadata: {
                idFacture: idFacture.toString(),
                idClient: idClient.toString()
            }
        });

        res.status(200).json({
            message: 'PaymentIntent créé ✅',
            client_secret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id
        });

    } catch (err) {
        console.error('Create Intent Error:', err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// CONFIRM PAYMENT
const confirmPayment = async (req, res) => {
    const { payment_intent_id } = req.body;
    const idUser = req.user.idUser;

    if (!payment_intent_id) return res.status(400).json({ message: 'payment_intent_id requis' });

    try {
        const paymentIntent = await stripe.paymentIntents.retrieve(payment_intent_id);
        if (paymentIntent.status !== 'succeeded') {
            return res.status(400).json({ message: `Paiement échoué: ${paymentIntent.status}` });
        }

        const idFacture = parseInt(paymentIntent.metadata.idFacture);
        const expectedIdClient = parseInt(paymentIntent.metadata.idClient);

        const [clientRows] = await db.query('SELECT idClient FROM clients WHERE idUser = ?', [idUser]);
        if (clientRows.length === 0 || clientRows[0].idClient !== expectedIdClient) {
            return res.status(403).json({ message: 'Accès non autorisé' });
        }

        // Get facture
        const [factureRows] = await db.query('SELECT * FROM factures WHERE idFacture = ? AND idClient = ?', [idFacture, expectedIdClient]);
        if (factureRows.length === 0) return res.status(404).json({ message: 'Facture non trouvée' });

        const facture = factureRows[0];

        // Insert transaction
        const [result] = await db.query(`
            INSERT INTO transactions 
            (idFacture, idClient, montant, modePaiement, statut, stripePaymentId)
            VALUES (?, ?, ?, 'carte', 'succes', ?)
        `, [idFacture, expectedIdClient, facture.montant, payment_intent_id]);

        // Update facture status
        await db.query('UPDATE factures SET statut = "payee" WHERE idFacture = ?', [idFacture]);

        // Notify admins
        const [admins] = await db.query('SELECT idUser FROM users WHERE role = "admin"');
        admins.forEach(admin => createNotification(admin.idUser, `💰 Payment of ${facture.montant} MAD succeeded`, 'payment'));

        // Notify client
        createNotification(idUser, `✅ Payment of ${facture.montant} MAD confirmed`, 'payment');

        res.status(200).json({
            message: '✅ Payment confirmé & traité',
            idTransaction: result.insertId,
            stripePaymentId: payment_intent_id
        });

    } catch (err) {
        console.error('Confirm Payment Error:', err);
        res.status(500).json({ message: 'Erreur confirmation' });
    }
};

// GET MY TRANSACTIONS
const getMyTransactions = async (req, res) => {
    try {
        const idUser = req.user.idUser;
        const [[client]] = await db.query('SELECT idClient FROM clients WHERE idUser = ?', [idUser]);
        if (!client) return res.status(404).json({ message: 'Client non trouvé' });

        const [results] = await db.query(`
            SELECT t.*,
                f.montant AS factureMontant,
                f.statut AS factureStatut,
                s.nom AS serviceNom
            FROM transactions t
            JOIN factures f ON t.idFacture = f.idFacture
            JOIN service_requests sr ON f.idRequest = sr.idRequest
            JOIN services s ON sr.idService = s.idService
            WHERE t.idClient = ?
            ORDER BY t.datePaiement DESC
        `, [client.idClient]);

        res.status(200).json(results);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// GET ALL TRANSACTIONS (admin)
const getAllTransactions = async (req, res) => {
    try {
        const [results] = await db.query(`
            SELECT t.*,
                u.nom AS clientNom,
                s.nom AS serviceNom,
                f.statut AS factureStatut
            FROM transactions t
            JOIN clients c ON t.idClient = c.idClient
            JOIN users u ON c.idUser = u.idUser
            JOIN factures f ON t.idFacture = f.idFacture
            JOIN service_requests sr ON f.idRequest = sr.idRequest
            JOIN services s ON sr.idService = s.idService
            ORDER BY t.datePaiement DESC
        `);

        res.status(200).json(results);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

module.exports = {
    createPaymentIntent,
    confirmPayment,
    getMyTransactions,
    getAllTransactions
};