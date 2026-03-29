import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const dropBtn = {
    width: '100%', display: 'block', padding: '10px 16px',
    backgroundColor: 'transparent', border: 'none', fontSize: '13px',
    color: '#475569', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
};

const AdminLayout = ({ children, title }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const [profileDropdown, setProfileDropdown] = useState(false);
    const [notifDropdown, setNotifDropdown] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchNotifications = async () => {
        try {
            const [notifRes, countRes] = await Promise.all([
                api.get('/notifications'),
                api.get('/notifications/unread-count'),
            ]);
            setNotifications(notifRes.data);
            setUnreadCount(countRes.data.count);
        } catch (err) { console.error(err); }
    };

    const handleOpenNotif = async () => {
        setNotifDropdown(!notifDropdown);
        setProfileDropdown(false);
        if (!notifDropdown && unreadCount > 0) {
            try {
                await api.put('/notifications/mark-read');
                setUnreadCount(0);
            } catch (err) { console.error(err); }
        }
    };

    const handleClearNotif = async () => {
        try {
            await api.delete('/notifications');
            setNotifications([]);
            setUnreadCount(0);
        } catch (err) { console.error(err); }
    };

    const navItems = [
        { id: '/admin/dashboard', label: 'Dashboard Overview', icon: '⊞' },
        { id: '/admin/users', label: 'User Management', icon: '👥' },
        { id: '/admin/services', label: 'Service Catalog', icon: '🛠️' },
        { id: '/admin/demandes', label: 'Service Requests', icon: '📋' },
        { id: '/admin/factures', label: 'Factures', icon: '💳' },
        { id: '/admin/transactions', label: 'Revenue', icon: '💰' },
    ];

    const systemItems = [
        { id: '/admin/profile', label: 'My Profile', icon: '👤' },
        { id: '/admin/settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <div style={st.page}>
            <aside style={st.sidebar}>
                <div style={st.sidebarLogo}>
                    <div style={st.sidebarLogoIcon}>IT</div>
                    <div>
                        <div style={st.sidebarLogoText}>IT E-Services</div>
                        <div style={st.sidebarLogoSub}>Admin Portal</div>
                    </div>
                </div>
                <div style={st.sidebarSection}>
                    <div style={st.sidebarSectionLabel}>MAIN</div>
                    {navItems.map(item => (
                        <button key={item.id}
                            style={location.pathname === item.id ? { ...st.navItem, ...st.navItemActive } : st.navItem}
                            onClick={() => navigate(item.id)}
                        >
                            <span style={st.navItemIcon}>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
                <div style={st.sidebarSection}>
                    <div style={st.sidebarSectionLabel}>SYSTEM</div>
                    {systemItems.map(item => (
                        <button key={item.id}
                            style={location.pathname === item.id ? { ...st.navItem, ...st.navItemActive } : st.navItem}
                            onClick={() => navigate(item.id)}
                        >
                            <span style={st.navItemIcon}>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
                <div style={st.sidebarFooter}>
                    <div style={st.sidebarUser}>
                        <div style={st.sidebarUserAvatar}>{user?.nom?.charAt(0).toUpperCase()}</div>
                        <div style={st.sidebarUserInfo}>
                            <div style={st.sidebarUserName}>{user?.nom}</div>
                            <div style={st.sidebarUserRole}>Admin</div>
                        </div>
                        <button style={st.sidebarLogoutBtn} onClick={() => { logout(); navigate('/'); }}>⏻</button>
                    </div>
                </div>
            </aside>

            <main style={st.main}>
                <div style={st.topbar}>
                    <h1 style={st.topbarTitle}>{title}</h1>
                    <div style={st.topbarRight}>
                        <div style={st.searchBox}>
                            <span style={st.searchIcon}>🔍</span>
                            <input type="text" placeholder="Global search..." style={st.searchInput} />
                        </div>

                        {/* Notification Bell */}
                        <div style={{ position: 'relative' }}>
                            <button
                                style={{ ...st.topbarNotif, position: 'relative' }}
                                onClick={handleOpenNotif}
                            >
                                🔔
                                {unreadCount > 0 && (
                                    <span style={st.notifBadge}>{unreadCount > 9 ? '9+' : unreadCount}</span>
                                )}
                            </button>
                            {notifDropdown && (
                                <>
                                    <div style={{ position: 'fixed', inset: 0, zIndex: 199 }} onClick={() => setNotifDropdown(false)} />
                                    <div style={st.notifDropdown}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid #f1f5f9', backgroundColor: '#f8fafc' }}>
                                            <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>Notifications</div>
                                            {notifications.length > 0 && (
                                                <button style={{ fontSize: '12px', color: '#94a3b8', backgroundColor: 'transparent', border: 'none', cursor: 'pointer' }} onClick={handleClearNotif}>Clear all</button>
                                            )}
                                        </div>
                                        <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                                            {notifications.length === 0 ? (
                                                <div style={{ padding: '32px 16px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>
                                                    <div style={{ fontSize: '28px', marginBottom: '8px' }}>🔔</div>
                                                    No notifications yet
                                                </div>
                                            ) : (
                                                notifications.map(n => (
                                                    <div key={n.idNotification} style={{
                                                        padding: '12px 16px',
                                                        borderBottom: '1px solid #f8fafc',
                                                        backgroundColor: n.isRead ? '#fff' : '#f0f9ff',
                                                    }}>
                                                        <div style={{ fontSize: '13px', color: '#0f172a', marginBottom: '4px' }}>{n.message}</div>
                                                        <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                                                            {new Date(n.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Profile Dropdown */}
                        <div style={{ position: 'relative' }}>
                            <div style={{ ...st.topbarUser, cursor: 'pointer' }} onClick={() => { setProfileDropdown(!profileDropdown); setNotifDropdown(false); }}>
                                <div style={st.topbarUserInfo}>
                                    <div style={st.topbarUserName}>{user?.nom}</div>
                                    <div style={st.topbarUserRole}>Platform Admin</div>
                                </div>
                                <div style={st.topbarAvatar}>{user?.nom?.charAt(0).toUpperCase()}</div>
                            </div>
                            {profileDropdown && (
                                <>
                                    <div style={{ position: 'fixed', inset: 0, zIndex: 199 }} onClick={() => setProfileDropdown(false)} />
                                    <div style={st.profileDropdown}>
                                        <div style={{ padding: '14px 16px', backgroundColor: '#f8fafc', borderBottom: '1px solid #f1f5f9' }}>
                                            <div style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>{user?.nom}</div>
                                            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>{user?.email}</div>
                                        </div>
                                        <button style={dropBtn} onClick={() => { navigate('/admin/dashboard'); setProfileDropdown(false); }}>⊞ Dashboard</button>
                                        <button style={dropBtn} onClick={() => { navigate('/admin/profile'); setProfileDropdown(false); }}>👤 My Profile</button>
                                        <button style={dropBtn} onClick={() => { navigate('/admin/settings'); setProfileDropdown(false); }}>⚙️ Settings</button>
                                        <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />
                                        <button style={{ ...dropBtn, color: '#e11d48' }} onClick={() => { logout(); navigate('/'); setProfileDropdown(false); }}>🚪 Logout</button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div>{children}</div>
            </main>
        </div>
    );
};

export const st = {
    page: { display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" },
    sidebar: { width: '240px', backgroundColor: '#0f172a', display: 'flex', flexDirection: 'column', flexShrink: 0, position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 10 },
    sidebarLogo: { display: 'flex', alignItems: 'center', gap: '10px', padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' },
    sidebarLogoIcon: { width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '800', color: '#fff', flexShrink: 0 },
    sidebarLogoText: { fontSize: '14px', fontWeight: '700', color: '#fff' },
    sidebarLogoSub: { fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '1px' },
    sidebarSection: { padding: '16px 8px 8px' },
    sidebarSectionLabel: { fontSize: '10px', fontWeight: '700', color: 'rgba(255,255,255,0.3)', letterSpacing: '1.5px', padding: '0 8px 8px' },
    navItem: { display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '9px 10px', borderRadius: '8px', border: 'none', backgroundColor: 'transparent', color: 'rgba(255,255,255,0.55)', fontSize: '13px', cursor: 'pointer', textAlign: 'left', marginBottom: '2px', fontFamily: 'inherit' },
    navItemActive: { backgroundColor: 'rgba(59,130,246,0.15)', color: '#60a5fa', fontWeight: '600' },
    navItemIcon: { fontSize: '15px', width: '20px', textAlign: 'center' },
    sidebarFooter: { marginTop: 'auto', padding: '16px', borderTop: '1px solid rgba(255,255,255,0.08)' },
    sidebarUser: { display: 'flex', alignItems: 'center', gap: '10px' },
    sidebarUserAvatar: { width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#3b82f6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700', flexShrink: 0 },
    sidebarUserInfo: { flex: 1 },
    sidebarUserName: { fontSize: '13px', fontWeight: '600', color: '#fff' },
    sidebarUserRole: { fontSize: '11px', color: 'rgba(255,255,255,0.4)' },
    sidebarLogoutBtn: { backgroundColor: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '16px', padding: '4px' },
    main: { marginLeft: '240px', flex: 1, padding: '24px', overflow: 'auto' },
    topbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
    topbarTitle: { fontSize: '20px', fontWeight: '700', color: '#0f172a', margin: 0 },
    topbarRight: { display: 'flex', alignItems: 'center', gap: '12px' },
    searchBox: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '8px 14px', width: '220px' },
    searchIcon: { fontSize: '13px', color: '#94a3b8' },
    searchInput: { border: 'none', outline: 'none', fontSize: '13px', color: '#475569', width: '100%', backgroundColor: 'transparent' },
    topbarNotif: { backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', width: '36px', height: '36px', cursor: 'pointer', fontSize: '15px', position: 'relative' },
    notifBadge: { position: 'absolute', top: '-6px', right: '-6px', backgroundColor: '#e11d48', color: '#fff', borderRadius: '50%', width: '18px', height: '18px', fontSize: '10px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    notifDropdown: { position: 'absolute', top: 'calc(100% + 8px)', right: 0, backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.12)', width: '320px', zIndex: 200, overflow: 'hidden' },
    profileDropdown: { position: 'absolute', top: 'calc(100% + 8px)', right: 0, backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.12)', minWidth: '200px', zIndex: 200, overflow: 'hidden' },
    topbarUser: { display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '6px 12px' },
    topbarUserInfo: { textAlign: 'right' },
    topbarUserName: { fontSize: '13px', fontWeight: '700', color: '#0f172a' },
    topbarUserRole: { fontSize: '11px', color: '#94a3b8' },
    topbarAvatar: { width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#3b82f6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700' },
    card: { backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', overflow: 'hidden' },
    cardPadding: { padding: '20px' },
    statsGrid4: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '20px' },
    statsGrid3: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '20px' },
    statCard: { backgroundColor: '#fff', borderRadius: '12px', padding: '18px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    statCardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
    statIcon: { width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' },
    statValue: { fontSize: '26px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px', marginBottom: '4px' },
    statLabel: { fontSize: '13px', color: '#94a3b8', fontWeight: '500' },
    tableHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #f8fafc' },
    tableTitle: { fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: 0 },
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { backgroundColor: '#f8fafc' },
    th: { padding: '10px 20px', fontSize: '11px', fontWeight: '700', color: '#94a3b8', textAlign: 'left', letterSpacing: '0.5px', textTransform: 'uppercase' },
    trEven: { borderBottom: '1px solid #f8fafc' },
    trOdd: { borderBottom: '1px solid #f8fafc', backgroundColor: '#fafafa' },
    td: { padding: '12px 20px', fontSize: '13px', color: '#475569' },
    tdEmpty: { padding: '40px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' },
    badge: { padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700', display: 'inline-block' },
    badgeOrange: { backgroundColor: '#fff7ed', color: '#ea580c' },
    badgeBlue: { backgroundColor: '#eff6ff', color: '#3b82f6' },
    badgeGreen: { backgroundColor: '#f0fdf4', color: '#16a34a' },
    badgeRed: { backgroundColor: '#fff1f2', color: '#e11d48' },
    badgeGray: { backgroundColor: '#f8fafc', color: '#64748b' },
    primaryBtn: { backgroundColor: '#3b82f6', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    filterBtn: { backgroundColor: '#fff', color: '#475569', border: '1px solid #e2e8f0', padding: '7px 14px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' },
    filterBtnActive: { backgroundColor: '#eff6ff', color: '#3b82f6', border: '1px solid #bfdbfe', padding: '7px 14px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' },
    searchBoxInline: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '8px 14px', width: '240px' },
    controlsRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', gap: '12px', flexWrap: 'wrap' },
    filtersRow: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
};

export default AdminLayout;