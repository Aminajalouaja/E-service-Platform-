import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ClientLayout, { st } from './Client/ClientLayout';
import api from '../services/api';

const DemandeForm = () => {
    const navigate = useNavigate();
    const { idService } = useParams();
    const [service, setService] = useState(null);
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [descError, setDescError] = useState('');

    useEffect(() => { fetchService(); }, [idService]);

    const fetchService = async () => {
        try {
            const res = await api.get(`/services/${idService}`);
            setService(res.data);
        } catch (err) { setError('Service not found'); }
        finally { setLoading(false); }
    };

    const validate = () => {
        if (!description.trim()) {
            setDescError('Description is required');
            return false;
        }
        if (description.trim().length < 20) {
            setDescError('Description must be at least 20 characters');
            return false;
        }
        if (description.trim().length > 1000) {
            setDescError('Description must be less than 1000 characters');
            return false;
        }
        setDescError('');
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!validate()) return;
        setSubmitting(true);
        try {
            await api.post('/requests', { idService: parseInt(idService), description });
            setSuccess('Request submitted successfully ✅');
            setTimeout(() => navigate('/mes-demandes'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Error submitting request');
        } finally { setSubmitting(false); }
    };

    const charCount = description.length;
    const isGood = charCount >= 20;
    const barColor = charCount === 0 ? '#e2e8f0' : charCount < 20 ? '#e53e3e' : charCount < 100 ? '#f59e0b' : '#16a34a';

    return (
        <ClientLayout title="New Service Request">
            <div style={{ maxWidth: '700px' }}>

                {/* Breadcrumb */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', fontSize: '13px', color: '#94a3b8' }}>
                    <span style={{ cursor: 'pointer', color: '#0ea5e9' }} onClick={() => navigate('/services')}>Services</span>
                    <span>›</span>
                    <span style={{ cursor: 'pointer', color: '#0ea5e9' }} onClick={() => navigate('/services')}>{service?.nom || 'Service'}</span>
                    <span>›</span>
                    <span style={{ color: '#475569', fontWeight: '600' }}>New Request</span>
                </div>

                {/* Service info card */}
                {!loading && service && (
                    <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', padding: '20px', marginBottom: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#f0f9ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                                    {service.categorie === 'IT Support' ? '💻' : service.categorie === 'Network' ? '🌐' : service.categorie === 'Security' ? '🔒' : service.categorie === 'Data' ? '💾' : service.categorie === 'Web' ? '🌍' : '🛠️'}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{service.nom}</h3>
                                    <span style={{ fontSize: '12px', backgroundColor: '#f0f9ff', color: '#0284c7', padding: '2px 8px', borderRadius: '100px', fontWeight: '700' }}>{service.categorie}</span>
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a' }}>{service.prix} MAD</div>
                                <div style={{ fontSize: '12px', color: '#16a34a', fontWeight: '600' }}>● Available</div>
                            </div>
                        </div>
                        <p style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.6', margin: 0 }}>{service.description}</p>
                        <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '700' }}>
                                {service.fournisseurNom?.charAt(0)}
                            </div>
                            <span style={{ fontSize: '13px', color: '#64748b' }}>Provider: <strong style={{ color: '#0f172a' }}>{service.fournisseurNom}</strong></span>
                        </div>
                    </div>
                )}

                {/* Form */}
                <div style={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', padding: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>Describe your issue</h3>
                    <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '20px' }}>Provide as much detail as possible to help our expert understand your needs</p>

                    {error && <div style={{ backgroundColor: '#fff1f2', color: '#e11d48', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>⚠ {error}</div>}
                    {success && <div style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>{success}</div>}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>
                                Problem Description <span style={{ color: '#e11d48' }}>*</span>
                            </label>
                            <textarea
                                value={description}
                                onChange={e => {
                                    setDescription(e.target.value);
                                    if (descError) setDescError('');
                                }}
                                rows={6}
                                placeholder="Describe your problem in detail. Include: what happened, when it started, what you've already tried..."
                                style={{
                                    width: '100%',
                                    padding: '12px 14px',
                                    border: descError ? '1px solid #e53e3e' : '1px solid #e2e8f0',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    outline: 'none',
                                    boxSizing: 'border-box',
                                    resize: 'vertical',
                                    fontFamily: 'inherit',
                                    lineHeight: '1.6',
                                    color: '#0f172a',
                                }}
                            />

                            {/* Character count bar */}
                            <div style={{ marginTop: '8px' }}>
                                <div style={{ height: '4px', backgroundColor: '#f1f5f9', borderRadius: '2px', overflow: 'hidden', marginBottom: '6px' }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${Math.min((charCount / 200) * 100, 100)}%`,
                                        backgroundColor: barColor,
                                        borderRadius: '2px',
                                        transition: 'width 0.3s, background-color 0.3s',
                                    }} />
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    {descError ? (
                                        <p style={{ fontSize: '12px', color: '#e53e3e', margin: 0 }}>⚠ {descError}</p>
                                    ) : (
                                        <p style={{ fontSize: '12px', color: isGood ? '#16a34a' : '#94a3b8', margin: 0 }}>
                                            {charCount < 20 ? `${20 - charCount} more characters needed` : '✅ Good description'}
                                        </p>
                                    )}
                                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>{charCount}/1000</span>
                                </div>
                            </div>
                        </div>

                        {/* Summary */}
                        {service && (
                            <div style={{ backgroundColor: '#f8fafc', borderRadius: '10px', padding: '16px', marginBottom: '20px' }}>
                                <div style={{ fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '10px' }}>Request Summary</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                                    <span style={{ color: '#94a3b8' }}>Service</span>
                                    <span style={{ fontWeight: '600', color: '#0f172a' }}>{service.nom}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                                    <span style={{ color: '#94a3b8' }}>Provider</span>
                                    <span style={{ fontWeight: '600', color: '#0f172a' }}>{service.fournisseurNom}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', paddingTop: '10px', borderTop: '1px solid #e2e8f0' }}>
                                    <span style={{ color: '#94a3b8' }}>Estimated Price</span>
                                    <span style={{ fontSize: '16px', fontWeight: '800', color: '#0ea5e9' }}>{service.prix} MAD</span>
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <button type="button" style={st.secondaryBtn} onClick={() => navigate('/services')}>Cancel</button>
                            <button
                                type="submit"
                                style={submitting || !isGood
                                    ? { ...st.primaryBtn, opacity: 0.6, cursor: 'not-allowed' }
                                    : st.primaryBtn
                                }
                                disabled={submitting || !isGood}
                            >
                                {submitting ? 'Submitting...' : 'Submit Request →'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ClientLayout>
    );
};

export default DemandeForm;