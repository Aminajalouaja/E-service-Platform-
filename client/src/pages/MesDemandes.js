import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientLayout, { st } from './Client/ClientLayout';
import api from '../services/api';
import { FaClock, FaCheckCircle, FaFlagCheckered, FaTimesCircle } from 'react-icons/fa';

const MesDemandes = () => {
    const navigate = useNavigate();
    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');
    const [search, setSearch] = useState('');

    useEffect(() => { fetchDemandes(); }, []);

    const fetchDemandes = async () => {
        try {
            const res = await api.get('/requests/my');
            setDemandes(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const getStatusStyle = (statut) => {
        switch (statut) {
            case 'en_attente': return { ...st.badge, ...st.badgeOrange };
            case 'acceptee':   return { ...st.badge, ...st.badgeBlue };
            case 'terminee':   return { ...st.badge, ...st.badgeGreen };
            case 'refusee':    return { ...st.badge, ...st.badgeRed };
            default:           return st.badge;
        }
    };

    const getStatusLabel = (statut) => {
    switch (statut) {
        case 'en_attente':
            return <><FaClock style={{ color: '#f0ad4e' }} /> Pending</>;
        case 'acceptee':
            return <><FaCheckCircle style={{ color: '#28a745' }} /> Accepted</>;
        case 'terminee':
            return <><FaFlagCheckered style={{ color: '#007bff' }} /> Completed</>;
        case 'refusee':
            return <><FaTimesCircle style={{ color: '#dc3545' }} /> Rejected</>;
        default:
            return statut;
    }
};

    const filtered = demandes
        .filter(d => filter === 'tous' || d.statut === filter)
        .filter(d => (d.serviceNom || '').toLowerCase().includes(search.toLowerCase()));

    return (
        <ClientLayout title="My Requests">

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '20px' }}>
                {[
                    { label: 'Total', value: demandes.length, bg: '#e0f2fe', color: '#0284c7', icon: '📋' },
                    { label: 'Pending', value: demandes.filter(d => d.statut === 'en_attente').length, bg: '#fff7ed', color: '#ea580c', icon: '⏳' },
                    { label: 'Accepted', value: demandes.filter(d => d.statut === 'acceptee').length, bg: '#e0f2fe', color: '#0284c7', icon: '✅' },
                    { label: 'Completed', value: demandes.filter(d => d.statut === 'terminee').length, bg: '#f0fdf4', color: '#16a34a', icon: '🏁' },
                ].map((s, i) => (
                    <div key={i} style={{ backgroundColor: '#fff', borderRadius: '12px', padding: '18px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', marginBottom: '12px' }}>{s.icon}</div>
                        <div style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px', marginBottom: '4px' }}>{loading ? '...' : s.value}</div>
                        <div style={{ fontSize: '13px', color: '#94a3b8' }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div style={st.card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #f8fafc' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: 0 }}>All Requests</h3>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '7px 12px' }}>
                            <span style={{ fontSize: '13px', color: '#94a3b8' }}>🔍</span>
                            <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: '13px', color: '#475569', backgroundColor: 'transparent', width: '160px' }} />
                        </div>
                        <button style={st.primaryBtn} onClick={() => navigate('/services')}>+ New Request</button>
                    </div>
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px' }}>
                    {['tous', 'en_attente', 'acceptee', 'terminee', 'refusee'].map(f => (
                        <button key={f}
                            style={filter === f
                                ? { backgroundColor: '#0ea5e9', color: '#fff', border: '1px solid #0ea5e9', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }
                                : { backgroundColor: '#fff', color: '#475569', border: '1px solid #e2e8f0', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }
                            }
                            onClick={() => setFilter(f)}
                        >
                            {f === 'tous' ? 'All' : f === 'en_attente' ? '⏳ Pending' : f === 'acceptee' ? '✅ Accepted' : f === 'terminee' ? '🏁 Completed' : '❌ Rejected'}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>Loading...</div>
                ) : filtered.length === 0 ? (
                    <div style={{ padding: '60px', textAlign: 'center' }}>
                        <div style={{ fontSize: '40px', marginBottom: '12px' }}>📋</div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>No requests found</div>
                        <div style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '20px' }}>Start by browsing our service catalogue</div>
                        <button style={st.primaryBtn} onClick={() => navigate('/services')}>Browse Services →</button>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8fafc' }}>
                                {['#ID', 'Service', 'Provider', 'Price', 'Description', 'Date', 'Status', 'Action'].map(h => (
                                    <th key={h} style={{ padding: '10px 20px', fontSize: '11px', fontWeight: '700', color: '#94a3b8', textAlign: 'left', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((d, i) => (
                                <tr key={d.idRequest} style={{ borderBottom: '1px solid #f8fafc', backgroundColor: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                                    <td style={{ padding: '12px 20px', fontSize: '13px', color: '#475569' }}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '12px', backgroundColor: '#f8fafc', padding: '2px 6px', borderRadius: '4px' }}>#{String(d.idRequest).padStart(4, '0')}</span>
                                    </td>
                                    <td style={{ padding: '12px 20px' }}>
                                        <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{d.serviceNom}</div>
                                    </td>
                                    <td style={{ padding: '12px 20px', fontSize: '13px', color: '#475569' }}>{d.fournisseurNom}</td>
                                    <td style={{ padding: '12px 20px', fontSize: '13px', fontWeight: '700', color: '#0f172a' }}>{d.servicePrix} MAD</td>
                                    <td style={{ padding: '12px 20px', fontSize: '12px', color: '#64748b', maxWidth: '180px' }}>
                                        {d.description?.length > 40 ? d.description.substring(0, 40) + '...' : d.description}
                                    </td>
                                    <td style={{ padding: '12px 20px', fontSize: '13px', color: '#475569' }}>
                                        {new Date(d.dateCreation).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td style={{ padding: '12px 20px' }}>
                                        <span style={getStatusStyle(d.statut)}>{getStatusLabel(d.statut)}</span>
                                    </td>
                                    <td style={{ padding: '12px 20px' }}>
                                        {d.statut === 'terminee' && (
                                            <button style={{ backgroundColor: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0', padding: '5px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontFamily: 'inherit' }} onClick={() => navigate('/factures')}>
                                                💳 Invoice
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                <div style={{ padding: '14px 20px', borderTop: '1px solid #f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: '#94a3b8' }}>Showing {filtered.length} of {demandes.length} requests</span>
                </div>
            </div>
        </ClientLayout>
    );
};

export default MesDemandes;