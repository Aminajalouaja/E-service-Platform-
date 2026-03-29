const express = require('express');
const router = express.Router();
const { 
    getAllServices, 
    getServiceById,
    getServicesByCategory,
    createService, 
    updateService, 
    deleteService 
} = require('../controllers/serviceController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAllServices);
router.get('/:id', getServiceById);
router.get('/categorie/:categorie', getServicesByCategory);

// Fournisseur only
router.post('/', verifyToken, verifyRole('fournisseur', 'admin'), createService);
router.put('/:id', verifyToken, verifyRole('fournisseur'), updateService);

// Admin only
router.delete('/:id', verifyToken, verifyRole('admin'), deleteService);

module.exports = router;