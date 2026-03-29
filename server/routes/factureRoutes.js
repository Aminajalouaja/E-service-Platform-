const express = require('express');
const router = express.Router();
const {
    getAllFactures,
    getMyFactures,
    getFactureById,
    generateFacture,
    updateFactureStatut
} = require('../controllers/factureController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

router.post('/',        verifyToken, verifyRole('admin'),          generateFacture);
router.get('/',         verifyToken, verifyRole('admin'),          getAllFactures);
router.get('/my',       verifyToken, verifyRole('client'),         getMyFactures);
router.put('/:id',      verifyToken, verifyRole('admin'),          updateFactureStatut);
router.get('/:id',      verifyToken,                               getFactureById);

module.exports = router;