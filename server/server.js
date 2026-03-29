const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Require all routes
const authRoutes      = require('./routes/authRoutes');
const serviceRoutes   = require('./routes/serviceRoutes');
const requestRoutes   = require('./routes/requestRoutes');
const factureRoutes   = require('./routes/factureRoutes');
const paiementRoutes  = require('./routes/paiementRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const userRoutes      = require('./routes/userRoutes');

app.use('/api/auth',        authRoutes);
app.use('/api/services',    serviceRoutes);
app.use('/api/requests',    requestRoutes);
app.use('/api/factures',    factureRoutes);
app.use('/api/paiements',   paiementRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/users',       userRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'E-Services API is running ✅' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

