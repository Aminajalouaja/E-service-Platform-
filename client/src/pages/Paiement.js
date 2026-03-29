import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ClientLayout, { st } from './Client/ClientLayout';
import StripePaymentForm from './StripePaymentForm';
import api from '../services/api';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || '');

const Paiement = () => {
    const navigate = useNavigate();
    const { idFacture } = useParams();
    const [facture, setFacture] = useState(null);
    const [clientSecret, setClientSecret] = useState(''); // ✅ client secret state
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [modePaiement, setModePaiement] = useState('carte');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch facture details
    const fetchFacture = useCallback(async () => {
        try {
            const res = await api.get(`/factures/${idFacture}`);
            console.log('Facture fetched:', res.data);  // 🔍 add this
            setFacture(res.data);

            // After facture is loaded, create payment intent
            const intentRes = await api.post('/paiements/create-intent', { idFacture });
            setClientSecret(intentRes.data.client_secret);
        } catch (err) {
            console.error(err);
            setError('Impossible de charger la facture ou de créer le paiement.');
        } finally {
            setLoading(false);
        }
    }, [idFacture]);

    useEffect(() => { 
        fetchFacture(); 
    }, [fetchFacture]);

    const handlePaymentSuccess = () => {
        setPaymentSuccess(true);
        setTimeout(() => navigate('/factures'), 2000);
    };

    const handlePaymentError = () => {
        setError('Paiement annulé');
    };

    const paymentModes = [
        { value: 'carte', label: 'Credit / Debit Card', icon: '💳', sub: 'Visa, Mastercard, CMI' },
        { value: 'virement', label: 'Bank Transfer', icon: '🏦', sub: 'Direct bank transfer' },
        { value: 'paypal', label: 'PayPal', icon: '🅿️', sub: 'Pay with your PayPal account' },
    ];

    return (
        <ClientLayout title="Payment">
            <div style={{ maxWidth: '600px' }}>
                {/* Breadcrumb */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', fontSize: '13px', color: '#94a3b8' }}>
                    <span style={{ cursor: 'pointer', color: '#0ea5e9' }} onClick={() => navigate('/factures')}>Factures</span>
                    <span>›</span>
                    <span style={{ color: '#475569', fontWeight: '600' }}>Paiement</span>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>Chargement...</div>
                ) : paymentSuccess ? (
                    <div style={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #f1f5f9', padding: '60px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
                        <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', marginBottom: '8px' }}>Paiement réussi !</h3>
                        <p style={{ fontSize: '15px', color: '#64748b', marginBottom: '8px' }}>Votre paiement de <strong>{facture?.montant} MAD</strong> a été traité.</p>
                        <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '24px' }}>Redirection vers vos factures...</p>
                        <button style={st.primaryBtn} onClick={() => navigate('/factures')}>Voir les factures →</button>
                    </div>
                ) : (
                    <>
                        {/* Invoice summary */}
                        <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', padding: '20px', marginBottom: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                            <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>Récapitulatif facture</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {[{ label: 'Facture', value: `#${String(facture?.idFacture || 0).padStart(4, '0')}` },
                                  { label: 'Service', value: facture?.serviceNom || 'N/A' },
                                  { label: 'Client', value: facture?.clientNom || 'N/A' },
                                  { label: 'Date émission', value: facture?.dateEmission ? new Date(facture.dateEmission).toLocaleDateString('fr-FR', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A' },
                                  { label: 'Date échéance', value: facture?.dateEcheance ? new Date(facture.dateEcheance).toLocaleDateString('fr-FR', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A' }]
                                  .map((item, i) => (
                                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                                        <span style={{ color: '#94a3b8' }}>{item.label}</span>
                                        <span style={{ fontWeight: '600', color: '#0f172a' }}>{item.value}</span>
                                    </div>
                                ))}
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', borderTop: '2px solid #f1f5f9', marginTop: '4px' }}>
                                    <span style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a' }}>Montant total</span>
                                    <span style={{ fontSize: '28px', fontWeight: '800', color: '#0ea5e9', letterSpacing: '-1px' }}>{facture?.montant || 0} MAD</span>
                                </div>
                            </div>
                        </div>

                        {/* Payment mode selection */}
                        <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', padding: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                            <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>Mode de paiement</h3>
                            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px' }}>Choisissez votre mode de paiement</p>

                            {error && <div style={{ backgroundColor: '#fff1f2', color: '#e11d48', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>{error}</div>}

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                                {paymentModes.map(mode => (
                                    <div key={mode.value} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '14px',
                                        padding: '14px 16px',
                                        borderRadius: '10px',
                                        border: modePaiement === mode.value ? '2px solid #0ea5e9' : '1px solid #e2e8f0',
                                        backgroundColor: modePaiement === mode.value ? '#f0f9ff' : '#fff',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                    }} onClick={() => setModePaiement(mode.value)}>
                                        <div style={{ width: '44px', height: '44px', borderRadius: '10px', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>{mode.icon}</div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{mode.label}</div>
                                            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{mode.sub}</div>
                                        </div>
                                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: modePaiement === mode.value ? '6px solid #0ea5e9' : '2px solid #e2e8f0', backgroundColor: '#fff', flexShrink: 0 }} />
                                    </div>
                                ))}
                            </div>

                            {/* Stripe payment form */}
                            {modePaiement === 'carte' && clientSecret && (
                                <Elements stripe={stripePromise} options={{ clientSecret }}>
                                    <StripePaymentForm 
                                        idFacture={idFacture} 
                                        amount={facture?.montant} 
                                        onSuccess={handlePaymentSuccess}
                                        onError={handlePaymentError}
                                    />
                                </Elements>
                            )}
                            {modePaiement !== 'carte' && (
                                <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
                                    Prochainement disponible...
                                </div>
                            )}

                            <div style={{ textAlign: 'center', marginTop: '14px', fontSize: '12px', color: '#94a3b8' }}>
                                🔒 Votre paiement est sécurisé et chiffré
                            </div>
                        </div>
                    </>
                )}
            </div>
        </ClientLayout>
    );
};

export default Paiement;