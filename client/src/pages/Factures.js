import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientLayout, { st } from './Client/ClientLayout';
import api from '../services/api';

const Factures = () => {
    const navigate = useNavigate();
    const [factures, setFactures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');

    useEffect(() => { fetchFactures(); }, []);

    const fetchFactures = async () => {
        try {
            const res = await api.get('/factures/my');
            setFactures(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const getStatutStyle = (statut) => {
        switch (statut) {
            case 'impayee': return { ...st.badge, ...st.badgeRed };
            case 'payee':   return { ...st.badge, ...st.badgeGreen };
            case 'annulee': return { ...st.badge, ...st.badgeGray };
            default:        return st.badge;
        }
    };

    const totalPaid = factures.filter(f => f.statut === 'payee').reduce((sum, f) => sum + f.montant, 0);
    const totalUnpaid = factures.filter(f => f.statut === 'impayee').reduce((sum, f) => sum + f.montant, 0);
    const filtered = factures.filter(f => filter === 'tous' || f.statut === filter);

    return (
        <ClientLayout title="My Invoices">

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '20px' }}>
                {[
                    { label: 'Total Invoices', value: factures.length, bg: '#e0f2fe', color: '#0284c7', icon: '💳' },
                    { label: 'Unpaid', value: factures.filter(f => f.statut === 'impayee').length, bg: '#fff1f2', color: '#e11d48', icon: '⏳' },
                    { label: 'Paid', value: factures.filter(f => f.statut === 'payee').length, bg: '#f0fdf4', color: '#16a34a', icon: '✅' },
                    { label: 'Amount Due', value: `${totalUnpaid} MAD`, bg: '#fff7ed', color: '#ea580c', icon: '💰' },
                ].map((s, i) => (
                    <div key={i} style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '18px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', marginBottom: '12px' }}>{s.icon}</div>
                        <div style={{ fontSize: i === 3 ? '18px' : '26px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px', marginBottom: '4px' }}>{loading ? '...' : s.value}</div>
                        <div style={{ fontSize: '13px', color: '#94a3b8' }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Unpaid alert */}
            {!loading && factures.filter(f => f.statut === 'impayee').length > 0 && (
                <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '12px', padding: '14px 20px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '20px' }}>⚠️</span>
                        <div>
                            <div style={{ fontSize: '14px', fontWeight: '700', color: '#92400e' }}>You have {factures.filter(f => f.statut === 'impayee').length} unpaid invoice(s)</div>
                            <div style={{ fontSize: '12px', color: '#b45309' }}>Total amount due: {totalUnpaid} MAD</div>
                        </div>
                    </div>
                    <button style={{ backgroundColor: '#ea580c', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }} onClick={() => setFilter('impayee')}>
                        View Unpaid →
                    </button>
                </div>
            )}

            {/* Table */}
            <div style={st.card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #f8fafc' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: 0 }}>All Invoices</h3>
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px' }}>
                    {['tous', 'impayee', 'payee', 'annulee'].map(f => (
                        <button key={f}
                            style={filter === f
                                ? { backgroundColor: '#0ea5e9', color: '#fff', border: '1px solid #0ea5e9', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }
                                : { backgroundColor: '#fff', color: '#475569', border: '1px solid #e2e8f0', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }
                            }
                            onClick={() => setFilter(f)}
                        >
                            {f === 'tous' ? 'All' : f === 'impayee' ? '⏳ Unpaid' : f === 'payee' ? '✅ Paid' : '❌ Cancelled'}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>Loading...</div>
                ) : filtered.length === 0 ? (
                    <div style={{ padding: '60px', textAlign: 'center' }}>
                        <div style={{ fontSize: '40px', marginBottom: '12px' }}>💳</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>No invoices found</div>
                        <div style={{ fontSize: '13px', color: '#94a3b8' }}>Your invoices will appear here after your requests are completed</div>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8fafc' }}>
                                {['#ID', 'Service', 'Amount', 'Issued', 'Due Date', 'Status', 'Action'].map(h => (
                                    <th key={h} style={{ padding: '10px 20px', fontSize: '11px', fontWeight: '700', color: '#94a3b8', textAlign: 'left', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((f, i) => (
                                <tr key={f.idFacture} style={{ borderBottom: '1px solid #f8fafc', backgroundColor: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                                    <td style={{ padding: '14px 20px' }}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '12px', backgroundColor: '#f8fafc', padding: '2px 6px', borderRadius: '4px', color: '#64748b' }}>#{String(f.idFacture).padStart(4, '0')}</span>
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{f.serviceNom}</div>
                                    </td>
                                    <td style={{ padding: '14px 20px', fontSize: '16px', fontWeight: '800', color: '#0f172a' }}>{f.montant} MAD</td>
                                    <td style={{ padding: '14px 20px', fontSize: '13px', color: '#475569' }}>
                                        {new Date(f.dateEmission).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td style={{ padding: '14px 20px', fontSize: '13px', color: '#475569' }}>
                                        {f.dateEcheance ? new Date(f.dateEcheance).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        <span style={getStatutStyle(f.statut)}>
                                            {f.statut === 'impayee' ? '⏳ Unpaid' : f.statut === 'payee' ? '✅ Paid' : '❌ Cancelled'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '14px 20px' }}>
                                        {f.statut === 'impayee' && (
                                            <button style={{ backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '7px 14px', borderRadius: '7px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', fontFamily: 'inherit' }} onClick={() => navigate(`/paiement/${f.idFacture}`)}>
                                                Pay Now →
                                            </button>
                                        )}
                                        {f.statut === 'payee' && (
                                            <span style={{ fontSize: '13px', color: '#16a34a', fontWeight: '600' }}>✅ Paid</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </ClientLayout>
    );
};

export default Factures;