const express = require('express');
const router = express.Router();
const {
    getAllRequests,
    getMyRequests,
    getFournisseurRequests,
    getRequestById,
    createRequest,
    updateRequestStatus
} = require('../controllers/requestController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

router.post('/',              verifyToken, verifyRole('client'),       createRequest);
router.get('/',               verifyToken, verifyRole('admin'),        getAllRequests);
router.get('/my',             verifyToken, verifyRole('client'),       getMyRequests);
router.get('/fournisseur',    verifyToken, verifyRole('fournisseur'),  getFournisseurRequests);
router.put('/:id/status',     verifyToken, verifyRole('fournisseur'),  updateRequestStatus);
router.get('/:id',            verifyToken,                             getRequestById);

module.exports = router;