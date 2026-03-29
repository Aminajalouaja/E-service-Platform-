import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout, { st } from './AdminLayout';
import api from '../../services/api';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ users: 0, services: 0, requests: 0, revenue: 0 });
    const [recentRequests, setRecentRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        try {
            const [usersRes, servicesRes, requestsRes, facturesRes] = await Promise.all([
                api.get('/users'),
                api.get('/services'),
                api.get('/requests'),
                api.get('/factures'),
            ]);
            const revenue = facturesRes.data
                .filter(f => f.statut === 'payee')
                .reduce((sum, f) => sum + f.montant, 0);
            setStats({
                users: usersRes.data.length,
                services: servicesRes.data.length,
                requests: requestsRes.data.length,
                revenue,
            });
            setRecentRequests(requestsRes.data.slice(0, 5));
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
            case 'en_attente': return '⏳ In Progress';
            case 'acceptee':   return '✅ Accepted';
            case 'terminee':   return '🏁 Completed';
            case 'refusee':    return '❌ Rejected';
            default:           return statut;
        }
    };

    return (
        <AdminLayout title="Dashboard Overview">

            {/* Stats */}
            <div style={st.statsGrid4}>
                {[
                    { label: 'Total Users', value: stats.users, bg: '#eff6ff', color: '#3b82f6', icon: '👥', path: '/admin/users' },
                    { label: 'Total Services', value: stats.services, bg: '#f0fdf4', color: '#16a34a', icon: '🛠️', path: '/admin/services' },
                    { label: 'Total Requests', value: stats.requests, bg: '#fff7ed', color: '#ea580c', icon: '📋', path: '/admin/demandes' },
                    { label: 'Total Revenue', value: `${stats.revenue.toLocaleString()} MAD`, bg: '#fefce8', color: '#ca8a04', icon: '💰', path: '/admin/transactions' },
                ].map((s, i) => (
                    <div key={i} style={{ ...st.statCard, cursor: 'pointer' }} onClick={() => navigate(s.path)}>
                        <div style={st.statCardTop}>
                            <div style={{ ...st.statIcon, backgroundColor: s.bg, color: s.color }}>{s.icon}</div>
                            <span style={{ fontSize: '11px', fontWeight: '700', padding: '3px 8px', borderRadius: '100px', backgroundColor: '#f0fdf4', color: '#16a34a' }}>+12%</span>
                        </div>
                        <div style={{ ...st.statValue, fontSize: i === 3 ? '20px' : '26px' }}>{loading ? '...' : s.value}</div>
                        <div style={st.statLabel}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Middle row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '16px', marginBottom: '20px' }}>

                {/* Chart */}
                <div style={{ ...st.card, padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                        <div>
                            <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: 0 }}>Performance Analytics</h3>
                            <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>Revenue overview for the last 6 months</p>
                        </div>
                        <span style={{ fontSize: '11px', backgroundColor: '#eff6ff', color: '#3b82f6', padding: '4px 10px', borderRadius: '100px', fontWeight: '600' }}>Last 6 Months</span>
                    </div>
                    <svg width="100%" height="140" viewBox="0 0 500 140" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3"/>
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                            </linearGradient>
                        </defs>
                        {[0,1,2,3,4,5].map(i => <line key={i} x1="0" y1={i*28} x2="500" y2={i*28} stroke="#f1f5f9" strokeWidth="1"/>)}
                        <path d="M0,100 C50,80 80,110 120,70 C160,30 180,90 220,60 C260,30 280,80 320,50 C360,20 380,70 420,40 C460,10 480,60 500,30 L500,140 L0,140 Z" fill="url(#grad)"/>
                        <path d="M0,100 C50,80 80,110 120,70 C160,30 180,90 220,60 C260,30 280,80 320,50 C360,20 380,70 420,40 C460,10 480,60 500,30" fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
                    </svg>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                        {['Jan','Feb','Mar','Apr','May','Jun'].map(m => <span key={m} style={{ fontSize: '11px', color: '#94a3b8' }}>{m}</span>)}
                    </div>
                </div>

                {/* Quick Actions */}
                <div style={{ ...st.card, padding: '20px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '14px' }}>Quick Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {[
                            { icon: '🛠️', bg: '#eff6ff', color: '#3b82f6', label: 'New Service', sub: 'Add to service catalog', path: '/admin/services' },
                            { icon: '👤', bg: '#f0fdf4', color: '#16a34a', label: 'Manage Users', sub: 'View all platform users', path: '/admin/users' },
                            { icon: '📊', bg: '#fefce8', color: '#ca8a04', label: 'View Revenue', sub: 'Check transactions', path: '/admin/transactions' },
                        ].map((action, i) => (
                            <button key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '10px', border: '1px solid #f1f5f9', backgroundColor: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' }} onClick={() => navigate(action.path)}>
                                <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: action.bg, color: action.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{action.icon}</div>
                                <div>
                                    <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{action.label}</div>
                                    <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '1px' }}>{action.sub}</div>
                                </div>
                                <span style={{ marginLeft: 'auto', color: '#cbd5e1', fontSize: '18px' }}>›</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Requests Table */}
            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>Recent Service Requests</h3>
                    <button style={{ fontSize: '13px', color: '#3b82f6', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate('/admin/demandes')}>View all →</button>
                </div>
                <table style={st.table}>
                    <thead>
                        <tr style={st.thead}>
                            <th style={st.th}>REQUEST ID</th>
                            <th style={st.th}>SERVICE NAME</th>
                            <th style={st.th}>CLIENT</th>
                            <th style={st.th}>STATUS</th>
                            <th style={st.th}>DATE</th>
                            <th style={st.th}>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="6" style={st.tdEmpty}>Loading...</td></tr>
                        ) : recentRequests.length === 0 ? (
                            <tr><td colSpan="6" style={st.tdEmpty}>No requests yet</td></tr>
                        ) : (
                            recentRequests.map((req, i) => (
                                <tr key={req.idRequest} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                    <td style={st.td}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#64748b', backgroundColor: '#f8fafc', padding: '2px 6px', borderRadius: '4px' }}>
                                            #{String(req.idRequest).padStart(4, '0')}
                                        </span>
                                    </td>
                                    <td style={st.td}>{req.serviceNom}</td>
                                    <td style={st.td}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700' }}>
                                                {req.clientNom?.charAt(0)}
                                            </div>
                                            <span>{req.clientNom}</span>
                                        </div>
                                    </td>
                                    <td style={st.td}><span style={getStatusStyle(req.statut)}>{getStatusLabel(req.statut)}</span></td>
                                    <td style={st.td}>{new Date(req.dateCreation).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                                    <td style={st.td}>
                                        <button style={{ backgroundColor: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#94a3b8' }} onClick={() => navigate('/admin/demandes')}>⋯</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;