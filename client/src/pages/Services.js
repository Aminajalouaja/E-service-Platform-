import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Services = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [activeNav, setActiveNav] = useState('/services');

    useEffect(() => { fetchServices(); }, []);

    const fetchServices = async () => {
        try {
            const res = await api.get('/services');
            setServices(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const categories = ['All', ...new Set(services.map(s => s.categorie))];

    const filtered = services
        .filter(s => activeCategory === 'All' || s.categorie === activeCategory)
        .filter(s =>
            s.nom.toLowerCase().includes(search.toLowerCase()) ||
            s.description.toLowerCase().includes(search.toLowerCase())
        );

    const navItems = [
        { label: 'Dashboard', icon: '⊞', path: '/dashboard' },
        { label: 'Browse Services', icon: '', path: '/services' },
        { label: 'My Requests', icon: '', path: '/mes-demandes' },
        { label: 'My Invoices', icon: '', path: '/factures' },
    ];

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
                    <div style={s.sidebarSectionLabel}>CATEGORIES</div>
                    {categories.map((cat, i) => (
                        <button
                            key={i}
                            style={activeCategory === cat ? { ...s.navItem, ...s.navItemActive } : s.navItem}
                            onClick={() => setActiveCategory(cat)}
                        >
                            <span style={s.navItemIcon}>
                                {cat === 'All' ? '' : cat === 'IT Support' ? '' : cat === 'Network' ? '' : cat === 'Security' ? '' : cat === 'Data' ? '' : cat === 'Web' ? '' : ''}
                            </span>
                            <span>{cat}</span>
                            <span style={s.catCount}>
                                {cat === 'All' ? services.length : services.filter(sv => sv.categorie === cat).length}
                            </span>
                        </button>
                    ))}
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
                    <h1 style={s.topbarTitle}>Service Catalogue</h1>
                    <div style={s.topbarRight}>
                        <div style={s.searchBox}>
                            <span style={{ fontSize: '13px', color: '#94a3b8' }}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search services..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                style={s.searchInput}
                            />
                        </div>
                        <button style={s.topbarNotif}>🔔</button>
                        <div style={s.topbarUser}>
                            <div style={s.topbarUserInfo}>
                                <div style={s.topbarUserName}>{user?.nom}</div>
                                <div style={s.topbarUserRole}>Client</div>
                            </div>
                            <div style={s.topbarAvatar}>{user?.nom?.charAt(0).toUpperCase()}</div>
                        </div>
                    </div>
                </div>

                {/* Header */}
                <div style={s.pageHeader}>
                    <div>
                        <h2 style={s.pageTitle}>
                            {activeCategory === 'All' ? 'All IT Services' : activeCategory}
                        </h2>
                        <p style={s.pageSubtitle}>
                            {filtered.length} service{filtered.length !== 1 ? 's' : ''} available
                            {search && ` for "${search}"`}
                        </p>
                    </div>
                    <div style={s.filterTabs}>
                        {['All', ...new Set(services.map(sv => sv.categorie))].map(cat => (
                            <button
                                key={cat}
                                style={activeCategory === cat ? { ...s.filterTab, ...s.filterTabActive } : s.filterTab}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Services grid */}
                {loading ? (
                    <div style={s.loadingState}>
                        <div style={s.loadingSpinner}>⏳</div>
                        <p>Loading services...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div style={s.emptyState}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>No services found</h3>
                        <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '20px' }}>Try adjusting your search or category filter</p>
                        <button style={s.primaryBtn} onClick={() => { setSearch(''); setActiveCategory('All'); }}>Clear filters</button>
                    </div>
                ) : (
                    <div style={s.grid}>
    {filtered.map(service => (
        <div key={service.idService} style={s.card}>

            {/* Image */}
            <div style={s.cardImg}>
                <img
                    src={
                        service.categorie === 'IT Support' ? 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=180&fit=crop' :
                        service.categorie === 'Network' ? 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=180&fit=crop' :
                        service.categorie === 'Security' ? 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=180&fit=crop' :
                        service.categorie === 'Data' ? 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=180&fit=crop' :
                        service.categorie === 'Web' ? 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=180&fit=crop' :
                        service.categorie === 'Mobile' ? 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=180&fit=crop' :
                        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=180&fit=crop'
                    }
                    alt={service.categorie}
                    style={s.cardImgEl}
                    onError={(e) => console.log('Image load failed for category:', service.categorie, e.target.src)}
                />
                <span style={s.categoryBadgeImg}>{service.categorie}</span>
            </div>

            {/* Content */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                <h3 style={s.cardTitle}>{service.nom}</h3>
                <p style={s.cardDesc}>{service.description}</p>

                <div style={s.cardProvider}>
                    <div style={s.providerAvatar}>{service.fournisseurNom?.charAt(0)}</div>
                    <span style={s.providerName}>{service.fournisseurNom}</span>
                    <span style={service.disponibilite ? s.availableBadge : s.unavailableBadge}>
                        {service.disponibilite ? '● Available' : '● Unavailable'}
                    </span>
                </div>

                <div style={s.cardFooter}>
                    <div>
                        <div style={s.priceLabel}>Starting from</div>
                        <div style={s.price}>{service.prix} MAD</div>
                    </div>
                    <button
                        style={service.disponibilite ? s.requestBtn : s.requestBtnDisabled}
                        disabled={!service.disponibilite}
                        onClick={() => navigate(`/demande/${service.idService}`)}
                    >
                        Request →
                    </button>
                </div>
            </div>

        </div>
    ))}
</div>
                )}
            </main>
        </div>
    );
};

const s = {
    page: { display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" },
    sidebar: { width: '240px', backgroundColor: '#0f172a', display: 'flex', flexDirection: 'column', flexShrink: 0, position: 'fixed', top: 0, left: 0, height: '100vh', zIndex: 10, overflowY: 'auto' },
    sidebarLogo: { display: 'flex', alignItems: 'center', gap: '10px', padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' },
    sidebarLogoIcon: { width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '800', color: '#fff', flexShrink: 0 },
    sidebarLogoText: { fontSize: '14px', fontWeight: '700', color: '#fff' },
    sidebarLogoSub: { fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '1px' },
    sidebarSection: { padding: '16px 8px 8px' },
    sidebarSectionLabel: { fontSize: '10px', fontWeight: '700', color: 'rgba(255,255,255,0.3)', letterSpacing: '1.5px', padding: '0 8px 8px' },
    navItem: { display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '9px 10px', borderRadius: '8px', border: 'none', backgroundColor: 'transparent', color: 'rgba(255,255,255,0.55)', fontSize: '13px', cursor: 'pointer', textAlign: 'left', marginBottom: '2px', fontFamily: 'inherit' },
    navItemActive: { backgroundColor: 'rgba(14,165,233,0.15)', color: '#38bdf8', fontWeight: '600' },
    navItemIcon: { fontSize: '15px', width: '20px', textAlign: 'center', flexShrink: 0 },
    catCount: { marginLeft: 'auto', backgroundColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)', padding: '1px 7px', borderRadius: '100px', fontSize: '11px' },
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
    searchBox: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '8px 14px', width: '240px' },
    searchInput: { border: 'none', outline: 'none', fontSize: '13px', color: '#475569', width: '100%', backgroundColor: 'transparent' },
    topbarNotif: { backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', width: '36px', height: '36px', cursor: 'pointer', fontSize: '15px' },
    topbarUser: { display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '6px 12px' },
    topbarUserInfo: { textAlign: 'right' },
    topbarUserName: { fontSize: '13px', fontWeight: '700', color: '#0f172a' },
    topbarUserRole: { fontSize: '11px', color: '#94a3b8' },
    topbarAvatar: { width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#0ea5e9', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700' },
    pageHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' },
    pageTitle: { fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: 0, letterSpacing: '-0.5px' },
    pageSubtitle: { fontSize: '13px', color: '#94a3b8', marginTop: '4px' },
    filterTabs: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
    filterTab: { padding: '6px 14px', border: '1px solid #e2e8f0', borderRadius: '100px', backgroundColor: '#fff', fontSize: '13px', color: '#475569', cursor: 'pointer', fontFamily: 'inherit' },
    filterTabActive: { backgroundColor: '#0ea5e9', color: '#fff', border: '1px solid #0ea5e9', fontWeight: '600' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
    card: { backgroundColor: '#fff', borderRadius: '16px', overflow: 'hidden', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', transition: 'box-shadow 0.2s' },
    cardImg: { position: 'relative', height: '160px', overflow: 'hidden', flexShrink: 0 },
    cardImgEl: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
    categoryBadgeImg: { position: 'absolute', top: '10px', left: '10px', backgroundColor: '#0ea5e9', color: '#fff', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700' },
    cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    cardIconWrapper: { width: '44px', height: '44px', borderRadius: '12px', backgroundColor: '#f0f9ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' },
    categoryBadge: { backgroundColor: '#f0f9ff', color: '#0284c7', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700' },
    cardTitle: { fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 },
    cardDesc: { fontSize: '13px', color: '#64748b', lineHeight: '1.6', margin: 0, flex: 1 },
    cardProvider: { display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '12px', borderTop: '1px solid #f8fafc' },
    providerAvatar: { width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: '700', flexShrink: 0 },
    providerName: { fontSize: '12px', color: '#64748b', flex: 1 },
    availableBadge: { fontSize: '11px', color: '#16a34a', fontWeight: '600' },
    unavailableBadge: { fontSize: '11px', color: '#e11d48', fontWeight: '600' },
    cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    priceLabel: { fontSize: '11px', color: '#94a3b8', marginBottom: '2px' },
    price: { fontSize: '20px', fontWeight: '800', color: '#0f172a', letterSpacing: '-0.5px' },
    requestBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    requestBtnDisabled: { backgroundColor: '#e2e8f0', color: '#94a3b8', border: 'none', padding: '9px 18px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'not-allowed', fontFamily: 'inherit' },
    primaryBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '9px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    loadingState: { textAlign: 'center', padding: '80px', color: '#94a3b8' },
    loadingSpinner: { fontSize: '32px', marginBottom: '12px' },
    emptyState: { textAlign: 'center', padding: '80px', backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #f1f5f9' },
};

export default Services;
