import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FournisseurLayout, { st } from './FournisseurLayout';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const s = {
    welcomeBanner: { backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '12px', padding: '20px 24px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    welcomeTitle: { fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: 0, marginBottom: '4px' },
    welcomeSubtitle: { fontSize: '13px', color: '#94a3b8', margin: 0 },
    middleRow: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: '16px' },
    linkBtn: { fontSize: '13px', color: '#0ea5e9', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontWeight: '600', fontFamily: 'inherit' },
    quickAction: { display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '10px', border: '1px solid #f1f5f9', backgroundColor: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' },
};

const FournisseurDashboard = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [demandes, setDemandes] = useState([]);
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        console.log('Dashboard debug - user:', user);
        const fetchData = async () => {
            try {
                const [demandesRes, servicesRes] = await Promise.all([
                    api.get('/requests/fournisseur'),
                    api.get('/services'),
                ]);
                console.log('Raw demandes length:', demandesRes.data.length);
                console.log('Raw services length:', servicesRes.data.length);
                console.log('Filtered services for nom "' + user?.nom + '":', servicesRes.data.filter(sv => sv.fournisseurNom?.trim() === user?.nom?.trim()).length);
                setDemandes(demandesRes.data);
                setServices(servicesRes.data.filter(sv => sv.fournisseurNom?.trim() === user?.nom?.trim()));
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load dashboard data');
                console.error('Dashboard API error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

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
            case 'en_attente': return '⏳ Pending';
            case 'acceptee':   return '✅ Accepted';
            case 'terminee':   return '🏁 Completed';
            case 'refusee':    return '❌ Rejected';
            default:           return statut;
        }
    };

    return (
        <FournisseurLayout title="Dashboard Overview">

            {/* Welcome */}
            {error && (
              <div style={{ backgroundColor: '#fff1f2', color: '#e11d48', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', border: '1px solid #fecdd3' }}>
                Error: {error}
              </div>
            )}
            <div style={s.welcomeBanner}>
                <div>
                    <h2 style={s.welcomeTitle}>Welcome back, {user?.nom} 👋</h2>
                    <p style={s.welcomeSubtitle}>Here's what's happening with your services today</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button style={st.filterBtn} onClick={() => navigate('/fournisseur/services')}>🛠️ Manage Services</button>
                    <button style={st.primaryBtn} onClick={() => navigate('/fournisseur/demandes')}>📋 View Requests</button>
                </div>
            </div>

            {/* Stats */}
            <div style={st.statsGrid4}>
                {[
                    { label: 'Total Requests', value: demandes.length, bg: '#e0f2fe', color: '#0284c7', icon: '📋', path: '/fournisseur/demandes' },
                    { label: 'Pending', value: demandes.filter(d => d.statut === 'en_attente').length, bg: '#fff7ed', color: '#ea580c', icon: '⏳', path: '/fournisseur/demandes' },
                    { label: 'Completed', value: demandes.filter(d => d.statut === 'terminee').length, bg: '#f0fdf4', color: '#16a34a', icon: '✅', path: '/fournisseur/demandes' },
                    { label: 'My Services', value: services.length, bg: '#f5f3ff', color: '#7c3aed', icon: '🛠️', path: '/fournisseur/services' },
                ].map((item, i) => (
                    <div key={i} style={{ ...st.statCard, cursor: 'pointer' }} onClick={() => navigate(item.path)}>
                        <div style={st.statCardTop}>
                            <div style={{ ...st.statIcon, backgroundColor: item.bg, color: item.color }}>{item.icon}</div>
                        </div>
                        <div style={st.statValue}>{loading ? '...' : item.value}</div>
                        <div style={st.statLabel}>{item.label}</div>
                    </div>
                ))}
            </div>

            {/* Middle row */}
            <div style={s.middleRow}>

                {/* Recent Requests */}
                <div style={st.card}>
                    <div style={st.tableHeader}>
                        <h3 style={st.tableTitle}>Recent Requests</h3>
                        <button style={s.linkBtn} onClick={() => navigate('/fournisseur/demandes')}>View all →</button>
                    </div>
                    <table style={st.table}>
                        <thead>
                            <tr style={st.thead}>
                                <th style={st.th}>CLIENT</th>
                                <th style={st.th}>SERVICE</th>
                                <th style={st.th}>PRICE</th>
                                <th style={st.th}>DATE</th>
                                <th style={st.th}>STATUS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" style={st.tdEmpty}>Loading...</td></tr>
                            ) : demandes.length === 0 ? (
                                <tr><td colSpan="5" style={st.tdEmpty}>No requests yet</td></tr>
                            ) : (
                                demandes.slice(0, 5).map((d, i) => (
                                    <tr key={d.idRequest} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                        <td style={st.td}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', flexShrink: 0 }}>
                                                    {d.clientNom?.charAt(0)}
                                                </div>
                                                <span style={{ fontWeight: '600', color: '#0f172a' }}>{d.clientNom}</span>
                                            </div>
                                        </td>
                                        <td style={st.td}>{d.serviceNom}</td>
                                        <td style={{ ...st.td, fontWeight: '700', color: '#0f172a' }}>{d.servicePrix} MAD</td>
                                        <td style={st.td}>{new Date(d.dateCreation).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                                        <td style={st.td}>
                                            <span style={getStatusStyle(d.statut)}>{getStatusLabel(d.statut)}</span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Right column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                    {/* Quick Actions */}
                    <div style={{ ...st.card, padding: '20px' }}>
                        <h3 style={{ ...st.tableTitle, marginBottom: '14px' }}>Quick Actions</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {[
                                { icon: '📋', bg: '#e0f2fe', color: '#0284c7', label: 'View Requests', sub: 'Manage client requests', path: '/fournisseur/demandes' },
                                { icon: '🛠️', bg: '#f5f3ff', color: '#7c3aed', label: 'Manage Services', sub: 'Add or edit services', path: '/fournisseur/services' },
                            ].map((action, i) => (
                                <button key={i} style={s.quickAction} onClick={() => navigate(action.path)}>
                                    <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: action.bg, color: action.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                                        {action.icon}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{action.label}</div>
                                        <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '1px' }}>{action.sub}</div>
                                    </div>
                                    <span style={{ marginLeft: 'auto', color: '#cbd5e1', fontSize: '18px' }}>›</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* My Services */}
                    <div style={{ ...st.card, padding: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h3 style={st.tableTitle}>My Services</h3>
                            <button style={s.linkBtn} onClick={() => navigate('/fournisseur/services')}>Manage →</button>
                        </div>
                        {loading ? (
                            <div style={{ textAlign: 'center', color: '#94a3b8', padding: '16px', fontSize: '13px' }}>Loading...</div>
                        ) : services.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '16px' }}>
                                <div style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '10px' }}>No services yet</div>
                                <button style={st.primaryBtn} onClick={() => navigate('/fournisseur/services')}>+ Add Service</button>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {services.slice(0, 4).map(svc => (
                                    <div key={svc.idService} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: '8px', backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', flexShrink: 0 }}>🛠️</div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{svc.nom}</div>
                                            <div style={{ fontSize: '11px', color: '#94a3b8' }}>{svc.categorie} · {svc.prix} MAD</div>
                                        </div>
                                        <span style={svc.disponibilite
                                            ? { ...st.badge, ...st.badgeGreen }
                                            : { ...st.badge, ...st.badgeRed }
                                        }>
                                            {svc.disponibilite ? 'Active' : 'Off'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </FournisseurLayout>
    );
};

export default FournisseurDashboard;