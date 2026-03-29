import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const ClientDashboard = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [demandes, setDemandes] = useState([]);
    const [factures, setFactures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeNav, setActiveNav] = useState('/dashboard');

    useEffect(() => { fetchData(); }, []);

    const fetchData = async () => {
        try {
            const [demandesRes, facturesRes] = await Promise.all([
                api.get('/requests/my'),
                api.get('/factures/my'),
            ]);
            setDemandes(demandesRes.data);
            setFactures(facturesRes.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const getStatusStyle = (statut) => {
        const base = { padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700', display: 'inline-block' };
        switch (statut) {
            case 'en_attente': return { ...base, backgroundColor: '#fff7ed', color: '#ea580c' };
            case 'acceptee':   return { ...base, backgroundColor: '#e0f2fe', color: '#0284c7' };
            case 'terminee':   return { ...base, backgroundColor: '#f0fdf4', color: '#16a34a' };
            case 'refusee':    return { ...base, backgroundColor: '#fff1f2', color: '#e11d48' };
            default:           return base;
        }
    };

    const navItems = [
        { label: 'Dashboard', icon: '⊞', path: '/dashboard' },
        { label: 'Browse Services', icon: '', path: '/services' },
        { label: 'My Requests', icon: '', path: '/mes-demandes' },
        { label: 'My Invoices', icon: '', path: '/factures' },
    ];

    const unpaidFactures = factures.filter(f => f.statut === 'impayee');

    return (
        <div style={s.page}>
            {/* Sidebar */}
            <aside style={s.sidebar}>
                <div style={s.sidebarLogo}>
                    <div style={s.sidebarLogoIcon}>IT</div>
                    <div>
                        <div style={s.sidebarLogoText}>IT E-Services</div>
                        <div style={s.sidebarLogoSub}>Client Portal</div>
                    </div>
                </div>
                <div style={s.sidebarSection}>
                    <div style={s.sidebarSectionLabel}>MAIN</div>
                    {navItems.map((item, i) => (
                        <button
                            key={i}
                            style={activeNav === item.path ? { ...s.navItem, ...s.navItemActive } : s.navItem}
                            onClick={() => { setActiveNav(item.path); navigate(item.path); }}
                        >
                            <span style={s.navItemIcon}>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
                <div style={s.sidebarSection}>
                    <div style={s.sidebarSectionLabel}>ACCOUNT</div>
                    <button style={s.navItem}>
                        <span style={s.navItemIcon}></span>
                        <span>My Profile</span>
                    </button>
                    <button style={s.navItem}>
                        <span style={s.navItemIcon}></span>
                        <span>Settings</span>
                    </button>
                </div>
                <div style={s.sidebarFooter}>
                    <div style={s.sidebarUser}>
                        <div style={s.sidebarUserAvatar}>{user?.nom?.charAt(0).toUpperCase()}</div>
                        <div style={s.sidebarUserInfo}>
                            <div style={s.sidebarUserName}>{user?.nom}</div>
                            <div style={s.sidebarUserRole}>Client</div>
                        </div>
                        <button style={s.sidebarLogoutBtn} onClick={() => { logout(); navigate('/'); }}>⏻</button>
                    </div>
                </div>
            </aside>

            {/* Main */}
            <main style={s.main}>
                {/* Topbar */}
                <div style={s.topbar}>
                    <h1 style={s.topbarTitle}>Dashboard Overview</h1>
                    <div style={s.topbarRight}>
                        <div style={s.searchBox}>
                            <span style={{ fontSize: '13px', color: '#94a3b8' }}>🔍</span>
                            <input type="text" placeholder="Search..." style={s.searchInput} />
                        </div>
                        <button style={s.topbarNotif}>🔔</button>

                        <div style={s.topbarUser}>
                            <div style={s.topbarUserInfo}>
                                <div style={s.topbarUserName}>{user?.nom}</div>
                                <div style={s.topbarUserRole}>{user?.role || 'Client'}</div>
                            </div>

                            <div style={s.topbarAvatar}>
                                {user?.nom?.charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </div>
                </div>


           

                {/* Welcome */}
                <div style={s.welcomeBanner}>
                    <div>
                        <h2 style={s.welcomeTitle}>Welcome back, {user?.nom} 👋</h2>
                        <p style={s.welcomeSubtitle}>Here's an overview of your IT service requests</p>
                    </div>
                    <button style={s.primaryBtn} onClick={() => navigate('/services')}>+ New Request</button>
                </div>

                {/* Stats */}
                <div style={s.statsGrid}>
                    {[
                        { label: 'Total Requests', value: demandes.length, bg: '#e0f2fe', color: '#0284c7', icon: '📋', path: '/mes-demandes' },
                        { label: 'Pending', value: demandes.filter(d => d.statut === 'en_attente').length, bg: '#fff7ed', color: '#ea580c', icon: '⏳', path: '/mes-demandes' },
                        { label: 'Completed', value: demandes.filter(d => d.statut === 'terminee').length, bg: '#f0fdf4', color: '#16a34a', icon: '✅', path: '/mes-demandes' },
                        { label: 'Unpaid Invoices', value: unpaidFactures.length, bg: '#fff1f2', color: '#e11d48', icon: '💳', path: '/factures' },
                    ].map((stat, i) => (
                        <div key={i} style={{ ...s.statCard, cursor: 'pointer' }} onClick={() => navigate(stat.path)}>
                            <div style={s.statCardTop}>
                                <div style={{ ...s.statIcon, backgroundColor: stat.bg, color: stat.color }}>{stat.icon}</div>
                            </div>
                            <div style={s.statValue}>{loading ? '...' : stat.value}</div>
                            <div style={s.statLabel}>{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Middle row */}
                <div style={s.middleRow}>
                    {/* Recent requests table */}
                    <div style={s.card}>
                        <div style={s.cardHeader}>
                            <h3 style={s.cardTitle}>Recent Requests</h3>
                            <button style={s.linkBtn} onClick={() => navigate('/mes-demandes')}>View all →</button>
                        </div>
                        <table style={s.table}>
                            <thead>
                                <tr style={s.thead}>
                                    <th style={s.th}>SERVICE</th>
                                    <th style={s.th}>PROVIDER</th>
                                    <th style={s.th}>DATE</th>
                                    <th style={s.th}>STATUS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="4" style={s.tdEmpty}>Loading...</td></tr>
                                ) : demandes.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={s.tdEmpty}>
                                            No requests yet.{' '}
                                            <span style={{ color: '#0ea5e9', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate('/services')}>
                                                Browse services →
                                            </span>
                                        </td>
                                    </tr>
                                ) : (
                                    demandes.slice(0, 5).map((d, i) => (
                                        <tr key={d.idRequest} style={i % 2 === 0 ? s.trEven : s.trOdd}>
                                            <td style={s.td}>
                                                <div style={{ fontWeight: '600', color: '#0f172a', fontSize: '13px' }}>{d.serviceNom}</div>
                                            </td>
                                            <td style={s.td}>{d.fournisseurNom}</td>
                                            <td style={s.td}>{new Date(d.dateCreation).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                                            <td style={s.td}><span style={getStatusStyle(d.statut)}>{d.statut === 'en_attente' ? '⏳ Pending' : d.statut === 'acceptee' ? '✅ Accepted' : d.statut === 'terminee' ? '🏁 Done' : '❌ Rejected'}</span></td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Right column */}
                    <div style={s.rightCol}>
                        {/* Quick actions */}
                        <div style={{ ...s.card, padding: '20px', marginBottom: '16px' }}>
                            <h3 style={{ ...s.cardTitle, marginBottom: '14px' }}>Quick Actions</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {[
                                    { icon: '🛠️', bg: '#e0f2fe', color: '#0284c7', label: 'Browse Services', sub: 'Find the right IT service', path: '/services' },
                                    { icon: '📋', bg: '#f0fdf4', color: '#16a34a', label: 'My Requests', sub: 'Track your requests', path: '/mes-demandes' },
                                    { icon: '💳', bg: '#fff7ed', color: '#ea580c', label: 'My Invoices', sub: 'View and pay invoices', path: '/factures' },
                                ].map((action, i) => (
                                    <button key={i} style={s.quickAction} onClick={() => navigate(action.path)}>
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

                        {/* Unpaid invoices */}
                        <div style={{ ...s.card, padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                                <h3 style={s.cardTitle}>Unpaid Invoices</h3>
                                <button style={s.linkBtn} onClick={() => navigate('/factures')}>View all →</button>
                            </div>
                            {loading ? (
                                <div style={{ textAlign: 'center', color: '#94a3b8', padding: '16px', fontSize: '13px' }}>Loading...</div>
                            ) : unpaidFactures.length === 0 ? (
                                <div style={{ textAlign: 'center', color: '#16a34a', padding: '16px', fontSize: '13px', fontWeight: '600' }}>✅ All invoices paid!</div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {unpaidFactures.slice(0, 3).map(f => (
                                        <div key={f.idFacture} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderRadius: '8px', backgroundColor: '#fff7ed', border: '1px solid #fed7aa' }}>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{f.serviceNom}</div>
                                                <div style={{ fontSize: '11px', color: '#94a3b8' }}>{f.montant} MAD</div>
                                            </div>
                                            <button style={{ backgroundColor: '#ea580c', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600', fontFamily: 'inherit' }} onClick={() => navigate(`/paiement/${f.idFacture}`)}>
                                                Pay →
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const s = {
    page: { display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" },
    sidebar: { width: '240px', backgroundColor: '#0f172a', display: 'flex', flexDirection: 'column', flexShrink: 0, position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 10 },
    sidebarLogo: { display: 'flex', alignItems: 'center', gap: '10px', padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' },
    sidebarLogoIcon: { width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '800', color: '#fff', flexShrink: 0 },
    sidebarLogoText: { fontSize: '14px', fontWeight: '700', color: '#fff' },
    sidebarLogoSub: { fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '1px' },
    sidebarSection: { padding: '16px 8px 8px' },
    sidebarSectionLabel: { fontSize: '10px', fontWeight: '700', color: 'rgba(255,255,255,0.3)', letterSpacing: '1.5px', padding: '0 8px 8px' },
    navItem: { display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '9px 10px', borderRadius: '8px', border: 'none', backgroundColor: 'transparent', color: 'rgba(255,255,255,0.55)', fontSize: '13px', cursor: 'pointer', textAlign: 'left', marginBottom: '2px', fontFamily: 'inherit' },
    navItemActive: { backgroundColor: 'rgba(14,165,233,0.15)', color: '#38bdf8', fontWeight: '600' },
    navItemIcon: { fontSize: '15px', width: '20px', textAlign: 'center' },
    sidebarFooter: { marginTop: 'auto', padding: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' },
    sidebarUser: { display: 'flex', alignItems: 'center', gap: '10px' },
    sidebarUserAvatar: { width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0ea5e9', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700', flexShrink: 0 },
    sidebarUserInfo: { flex: 1 },
    sidebarUserName: { fontSize: '13px', fontWeight: '600', color: '#fff' },
    sidebarUserRole: { fontSize: '11px', color: 'rgba(255,255,255,0.4)' },
    sidebarLogoutBtn: { backgroundColor: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '16px', padding: '4px' },
    main: { marginLeft: '240px', flex: 1, padding: '24px', overflow: 'auto' },
    topbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    topbarTitle: { fontSize: '20px', fontWeight: '700', color: '#0f172a', margin: 0 },
    topbarRight: { display: 'flex', alignItems: 'center', gap: '12px' },
    searchBox: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '8px 14px', width: '220px' },
    searchInput: { border: 'none', outline: 'none', fontSize: '13px', color: '#475569', width: '100%', backgroundColor: 'transparent' },
    topbarNotif: { backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', width: '36px', height: '36px', cursor: 'pointer', fontSize: '15px' },
    topbarUser: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
        padding: '6px 12px',
        position: 'relative', 
        cursor: 'pointer'
    },
    topbarUserInfo: { textAlign: 'right' },
    topbarUserName: { fontSize: '13px', fontWeight: '700', color: '#0f172a' },
    topbarUserRole: { fontSize: '11px', color: '#94a3b8' },
    topbarAvatar: { width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#0ea5e9', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700' },
    welcomeBanner: { backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '12px', padding: '20px 24px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    welcomeTitle: { fontSize: '18px', fontWeight: '700', color: '#0f172a', margin: 0, marginBottom: '4px' },
    welcomeSubtitle: { fontSize: '13px', color: '#94a3b8', margin: 0 },
    primaryBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '20px' },
    statCard: { backgroundColor: '#fff', borderRadius: '12px', padding: '18px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    statCardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
    statIcon: { width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' },
    statValue: { fontSize: '26px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px', marginBottom: '4px' },
    statLabel: { fontSize: '13px', color: '#94a3b8', fontWeight: '500' },
    middleRow: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: '16px' },
    rightCol: { display: 'flex', flexDirection: 'column' },
    card: { backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', overflow: 'hidden' },
    cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #f8fafc' },
    cardTitle: { fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: 0 },
    linkBtn: { fontSize: '13px', color: '#0ea5e9', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontWeight: '600', fontFamily: 'inherit' },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { backgroundColor: '#f8fafc' },
    th: { padding: '10px 20px', fontSize: '11px', fontWeight: '700', color: '#94a3b8', textAlign: 'left', letterSpacing: '0.5px', textTransform: 'uppercase' },
    trEven: { borderBottom: '1px solid #f8fafc' },
    trOdd: { borderBottom: '1px solid #f8fafc', backgroundColor: '#fafafa' },
    td: { padding: '12px 20px', fontSize: '13px', color: '#475569' },
    tdEmpty: { padding: '32px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' },
    quickAction: { display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '10px', border: '1px solid #f1f5f9', backgroundColor: 'transparent', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'inherit' },
};

export default ClientDashboard;