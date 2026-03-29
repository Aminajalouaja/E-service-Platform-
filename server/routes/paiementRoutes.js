const express = require('express');
const router = express.Router();
const {
    createPaymentIntent,
    confirmPayment,
    getMyTransactions,
    getAllTransactions
} = require('../controllers/paiementController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// CREATE PAYMENT INTENT - Frontend calls first (uses idFacture)
router.post('/create-intent', verifyToken, createPaymentIntent);

// CONFIRM PAYMENT - Frontend calls after Stripe confirms
router.post('/', verifyToken, verifyRole('client'), confirmPayment);

router.get('/my', verifyToken, verifyRole('client'), getMyTransactions);
router.get('/', verifyToken, verifyRole('admin'), getAllTransactions);

module.exports = router;
