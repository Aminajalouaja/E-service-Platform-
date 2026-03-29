import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AllServices = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const categories = ['All', 'IT Support', 'Network', 'Security', 'Data', 'Web', 'Mobile'];

    const allServices = [
        { id: 1, title: 'IT Technical Support', desc: 'Expert assistance for all your technical issues. Hardware and software troubleshooting by certified professionals.', price: '150 MAD', category: 'IT Support', popular: true },
        { id: 2, title: 'Computer Repair', desc: 'Complete hardware diagnosis and professional repair service for laptops and desktops.', price: '250 MAD', category: 'IT Support', popular: false },
        { id: 3, title: 'Software Installation', desc: 'Professional installation and configuration of any software, OS or applications.', price: '100 MAD', category: 'IT Support', popular: false },
        { id: 4, title: 'Network Setup', desc: 'Configure your local network, WiFi infrastructure and internet connection professionally.', price: '300 MAD', category: 'Network', popular: true },
        { id: 5, title: 'Network Troubleshooting', desc: 'Diagnose and fix network connectivity issues, slow speeds and configuration problems.', price: '200 MAD', category: 'Network', popular: false },
        { id: 6, title: 'Cybersecurity Check', desc: 'Full security audit and vulnerability assessment report for your systems and network.', price: '500 MAD', category: 'Security', popular: true },
        { id: 7, title: 'Virus & Malware Removal', desc: 'Complete removal of viruses, malware, ransomware and other malicious software.', price: '180 MAD', category: 'Security', popular: false },
        { id: 8, title: 'Data Recovery', desc: 'Professional recovery of lost or deleted data from hard drives, SSDs and USB drives.', price: '400 MAD', category: 'Data', popular: false },
        { id: 9, title: 'Cloud Storage Setup', desc: 'Setup and configure Google Drive, OneDrive or Dropbox for your business needs.', price: '150 MAD', category: 'Data', popular: false },
        { id: 10, title: 'Website Development', desc: 'Custom website development tailored to your business needs and specifications.', price: '1500 MAD', category: 'Web', popular: true },
        { id: 11, title: 'Website Maintenance', desc: 'Monthly maintenance, updates and performance optimization for your website.', price: '200 MAD', category: 'Web', popular: false },
        { id: 12, title: 'Website Creation & Hosting', desc: 'Complete website creation with hosting setup and domain configuration.', price: '800 MAD', category: 'Web', popular: false },
        { id: 13, title: 'Mobile App Development', desc: 'Professional Android and iOS mobile application development for your business.', price: '3000 MAD', category: 'Mobile', popular: false },
        { id: 14, title: 'Hardware Upgrade', desc: 'RAM, SSD and hardware upgrades to boost your computer performance significantly.', price: '200 MAD', category: 'IT Support', popular: false },
        { id: 15, title: 'Email Setup & Config', desc: 'Professional email setup and configuration for business accounts and domains.', price: '120 MAD', category: 'IT Support', popular: false },
    ];

    const filtered = allServices
        .filter(sv => activeCategory === 'All' || sv.category === activeCategory)
        .filter(sv =>
            sv.title.toLowerCase().includes(search.toLowerCase()) ||
            sv.desc.toLowerCase().includes(search.toLowerCase())
        );

    const categoryCount = (cat) => cat === 'All'
        ? allServices.length
        : allServices.filter(sv => sv.category === cat).length;

    const getServiceImg = (category) => {
        switch (category) {
            case 'IT Support': return 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=160&fit=crop';
            case 'Network': return 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=160&fit=crop';
            case 'Security': return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=160&fit=crop';
            case 'Data': return 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=160&fit=crop';
            case 'Web': return 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=160&fit=crop';
            case 'Mobile': return 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=160&fit=crop';
            default: return 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=160&fit=crop';
        }
    };

    const handleRequest = () => {
        if (user?.role === 'client') navigate('/services');
        else navigate('/login');
    };

    return (
        <div style={s.page}>
            {/* Navbar */}
            <nav style={s.navbar}>
                <div style={s.navInner}>
                    {/* Logo - LEFT  */}
     
<div style={s.logo} onClick={() => navigate('/')}>
    <img 
        src="logooo.png" 
        alt="ServiceHub Logo" 
        style={{ width: '60px', height: '60px', marginRight: '8px' }} 
    />
    <span style={s.logoText}>ServiceHub</span>
</div>
                    <div style={s.navLinks}>
                        <span style={s.navLinkActive}>Services</span>
                        <span style={s.navLink} onClick={() => navigate('/')}>Home</span>
                        <span style={s.navLink} onClick={() => navigate('/about')}>About</span>
                    </div>
                    <div style={s.navActions}>
                        {user ? (
                            <div style={s.userMenu}>
                                <button style={s.userMenuBtn} onClick={() => setDropdownOpen(!dropdownOpen)}>
                                    <div style={s.userAvatar}>{user.nom.charAt(0).toUpperCase()}</div>
                                    <span style={s.userMenuName}>{user.nom}</span>
                                    <span style={s.userMenuArrow}>{dropdownOpen ? '▲' : '▼'}</span>
                                </button>
                                {dropdownOpen && (
                                    <div style={s.dropdown}>
                                        <div style={s.dropdownHeader}>
                                            <div style={s.dropdownName}>{user.nom}</div>
                                            <div style={s.dropdownRole}>{user.role}</div>
                                        </div>
                                        <div style={s.dropdownDivider} />
                                        <button style={s.dropdownItem} onClick={() => {
                                            if (user.role === 'admin') navigate('/admin/dashboard');
                                            else if (user.role === 'fournisseur') navigate('/fournisseur/dashboard');
                                            else navigate('/dashboard');
                                            setDropdownOpen(false);
                                        }}> Dashboard</button>
                                        {user.role === 'client' && (
                                            <>
                                                <button style={s.dropdownItem} onClick={() => { navigate('/services'); setDropdownOpen(false); }}> Services</button>
                                                <button style={s.dropdownItem} onClick={() => { navigate('/mes-demandes'); setDropdownOpen(false); }}> Mes Demandes</button>
                                                <button style={s.dropdownItem} onClick={() => { navigate('/factures'); setDropdownOpen(false); }}> Factures</button>
                                            </>
                                        )}
                                        {user.role === 'fournisseur' && (
                                            <>
                                                <button style={s.dropdownItem} onClick={() => { navigate('/fournisseur/demandes'); setDropdownOpen(false); }}> Mes Demandes</button>
                                                <button style={s.dropdownItem} onClick={() => { navigate('/fournisseur/services'); setDropdownOpen(false); }}> Mes Services</button>
                                            </>
                                        )}
                                        {user.role === 'admin' && (
                                            <>
                                                <button style={s.dropdownItem} onClick={() => { navigate('/admin/users'); setDropdownOpen(false); }}> Utilisateurs</button>
                                                <button style={s.dropdownItem} onClick={() => { navigate('/admin/demandes'); setDropdownOpen(false); }}> Demandes</button>
                                            </>
                                        )}
                                        <div style={s.dropdownDivider} />
                                        <button style={s.dropdownItemRed} onClick={() => { logout(); setDropdownOpen(false); navigate('/'); }}> Déconnexion</button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <button style={s.navLoginBtn} onClick={() => navigate('/login')}>Login</button>
                                <button style={s.navRegisterBtn} onClick={() => navigate('/register')}>Get Started</button>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <div style={s.heroBanner}>
                <div style={s.heroBannerInner}>
                    <h1 style={s.heroBannerTitle}>All IT Services</h1>
                    <p style={s.heroBannerSubtitle}>Browse our complete catalogue of professional IT services</p>
                    <div style={s.searchWrapper}>
                        <span style={s.searchIcon}>🔍</span>
                        <input type="text" placeholder="Search services..." value={search} onChange={e => setSearch(e.target.value)} style={s.searchInput} />
                    </div>
                </div>
            </div>

            {/* Main */}
            <div style={s.main}>
                <div style={s.mainInner}>
                    {/* Sidebar */}
                    <aside style={s.sidebar}>
                        <h3 style={s.sidebarTitle}>Categories</h3>
                        <div style={s.categoryList}>
                            {categories.map(cat => (
                                <button key={cat} style={activeCategory === cat ? { ...s.categoryBtn, ...s.categoryBtnActive } : s.categoryBtn} onClick={() => setActiveCategory(cat)}>
                                    <span>{cat}</span>
                                    <span style={activeCategory === cat ? { ...s.categoryCount, ...s.categoryCountActive } : s.categoryCount}>{categoryCount(cat)}</span>
                                </button>
                            ))}
                        </div>
                        <div style={s.sidebarCta}>
                            <h4 style={s.sidebarCtaTitle}>Need help choosing?</h4>
                            <p style={s.sidebarCtaDesc}>Contact our team and we'll find the right service for you.</p>
                            <button style={s.sidebarCtaBtn} onClick={() => navigate('/about#contact')}>Contact Us</button>
                        </div>
                    </aside>

                    {/* Content */}
                    <div style={s.content}>
                        <div style={s.contentHeader}>
                            <p style={s.resultsText}>{filtered.length} service{filtered.length !== 1 ? 's' : ''} found {activeCategory !== 'All' && `in ${activeCategory}`}</p>
                        </div>
                        {filtered.length === 0 ? (
                            <div style={s.empty}>
                                <div style={{ fontSize: '40px', marginBottom: '12px' }}>🔍</div>
                                <div style={s.emptyTitle}>No services found</div>
                                <p style={s.emptyDesc}>Try adjusting your search or category filter</p>
                                <button style={s.emptyBtn} onClick={() => { setSearch(''); setActiveCategory('All'); }}>Clear filters</button>
                            </div>
                        ) : (
                            <div style={s.grid}>
                                {filtered.map(service => (
                                    <div key={service.id} style={s.card}>
                                        {service.popular && <div style={s.popularBadge}>Popular</div>}
                                        <div style={s.cardImgWrapper}>
                                            <img src={getServiceImg(service.category)} alt={service.category} style={s.cardImg} />
                                            <span style={s.cardCategoryBadge}>{service.category}</span>
                                        </div>
                                        <div style={s.cardContent}>
                                            <h3 style={s.cardTitle}>{service.title}</h3>
                                            <p style={s.cardDesc}>{service.desc}</p>
                                            <div style={s.cardFooter}>
                                                <div>
                                                    <div style={s.cardPriceLabel}>Starting from</div>
                                                    <div style={s.cardPrice}>{service.price}</div>
                                                </div>
                                                <button style={s.cardBtn} onClick={handleRequest}>
                                                    {user?.role === 'client' ? 'Request →' : 'Login to Request →'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer style={s.footer}>
                <div style={s.footerInner}>
                    <div style={s.footerTop}>
                        <div>
                            <div style={s.logo}>
                                <span style={s.logoIcon}>
                                    <img 
        src="logooo.png"  
        alt="ServiceHub Logo" 
        style={{ width: '60px', height: '60px', marginRight: '8px' }} 
    />
                                </span>
                                <span style={{ ...s.logoText, color: '#fff' }}>ServiceHub</span>
                            </div>
                            <p style={s.footerDesc}>Professional IT services platform across Morocco.</p>
                        </div>
                        <div style={s.footerLinks}>
                            <span style={s.footerLink} onClick={() => navigate('/')}>Home</span>
                            <span style={s.footerLink} onClick={() => navigate('/about')}>About</span>
                            <span style={s.footerLink} onClick={() => navigate('/login')}>Login</span>
                            <span style={s.footerLink} onClick={() => navigate('/register')}>Register</span>
                        </div>
                    </div>
                    <div style={s.footerBottom}>
                        <p style={s.footerCopy}>© 2026 ServiceHub. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const s = {
    page: { fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif", backgroundColor: '#ffffff', color: '#1a1a2e', minHeight: '100vh' },
    navbar: { position: 'sticky', top: 0, zIndex: 100, backgroundColor: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #f0f0f0' },
    navInner: { maxWidth: '1200px', margin: '0 auto', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    logo: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' },
    logoIcon: { fontSize: '20px' },
    logoText: { fontSize: '18px', fontWeight: '700', color: '#1a1a2e', letterSpacing: '-0.5px' },
    navLinks: { display: 'flex', gap: '28px', alignItems: 'center' },
    navLink: { color: '#555', textDecoration: 'none', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
    navLinkActive: { color: '#0ea5e9', fontSize: '14px', fontWeight: '700', cursor: 'pointer', borderBottom: '2px solid #0ea5e9', paddingBottom: '2px' },
    navActions: { display: 'flex', gap: '10px', alignItems: 'center' },
    navLoginBtn: { backgroundColor: 'transparent', color: '#1a1a2e', border: '1.5px solid #e0e0e0', padding: '8px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    navRegisterBtn: { backgroundColor: '#0ea5e9', color: '#ffffff', border: 'none', padding: '8px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    userMenu: { position: 'relative' },
    userMenuBtn: { display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'transparent', border: '1.5px solid #e0e0e0', padding: '7px 14px', borderRadius: '100px', cursor: 'pointer', fontSize: '14px', color: '#1a1a2e' },
    userAvatar: { width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#0ea5e9', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '700', flexShrink: 0 },
    userMenuName: { fontWeight: '600', fontSize: '14px' },
    userMenuArrow: { fontSize: '10px', color: '#94a3b8' },
    dropdown: { position: 'absolute', top: 'calc(100% + 10px)', right: 0, backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', boxShadow: '0 10px 40px rgba(0,0,0,0.12)', minWidth: '220px', zIndex: 200, overflow: 'hidden' },
    dropdownHeader: { padding: '16px 16px 12px', backgroundColor: '#f8fafc' },
    dropdownName: { fontSize: '14px', fontWeight: '700', color: '#0f172a' },
    dropdownRole: { fontSize: '12px', color: '#0ea5e9', fontWeight: '600', textTransform: 'capitalize', marginTop: '2px' },
    dropdownDivider: { height: '1px', backgroundColor: '#f1f5f9' },
    dropdownItem: { width: '100%', display: 'block', padding: '11px 16px', backgroundColor: 'transparent', border: 'none', fontSize: '14px', color: '#475569', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' },
    dropdownItemRed: { width: '100%', display: 'block', padding: '11px 16px', backgroundColor: 'transparent', border: 'none', fontSize: '14px', color: '#e53e3e', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' },
    heroBanner: { background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)', padding: '60px 32px' },
    heroBannerInner: { maxWidth: '700px', margin: '0 auto', textAlign: 'center' },
    heroBannerTitle: { fontSize: '42px', fontWeight: '800', color: '#ffffff', letterSpacing: '-1px', marginBottom: '12px' },
    heroBannerSubtitle: { fontSize: '16px', color: 'rgba(255,255,255,0.6)', marginBottom: '32px' },
    searchWrapper: { position: 'relative', maxWidth: '500px', margin: '0 auto' },
    searchIcon: { position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', zIndex: 1 },
    searchInput: { width: '100%', padding: '14px 16px 14px 44px', borderRadius: '12px', border: 'none', fontSize: '15px', outline: 'none', boxSizing: 'border-box', backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', backdropFilter: 'blur(8px)' },
    main: { backgroundColor: '#f8fafc', minHeight: '600px' },
    mainInner: { maxWidth: '1200px', margin: '0 auto', padding: '40px 32px', display: 'flex', gap: '32px', alignItems: 'flex-start' },
    sidebar: { width: '240px', flexShrink: 0, position: 'sticky', top: '80px' },
    sidebarTitle: { fontSize: '13px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' },
    categoryList: { display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '32px' },
    categoryBtn: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', backgroundColor: 'transparent', border: '1px solid transparent', borderRadius: '10px', fontSize: '14px', fontWeight: '500', color: '#475569', cursor: 'pointer', textAlign: 'left' },
    categoryBtnActive: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', color: '#0ea5e9', fontWeight: '700', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
    categoryCount: { backgroundColor: '#f1f5f9', color: '#94a3b8', padding: '2px 8px', borderRadius: '100px', fontSize: '12px', fontWeight: '600' },
    categoryCountActive: { backgroundColor: '#e0f2fe', color: '#0ea5e9' },
    sidebarCta: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
    sidebarCtaTitle: { fontSize: '14px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' },
    sidebarCtaDesc: { fontSize: '13px', color: '#64748b', lineHeight: '1.5', marginBottom: '16px' },
    sidebarCtaBtn: { width: '100%', padding: '10px', backgroundColor: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
    content: { flex: 1 },
    contentHeader: { marginBottom: '20px' },
    resultsText: { fontSize: '14px', color: '#64748b' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px' },
    card: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', position: 'relative', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' },
    popularBadge: { position: 'absolute', top: '10px', right: '10px', backgroundColor: '#f59e0b', color: '#fff', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700', zIndex: 2 },
    cardImgWrapper: { position: 'relative', height: '150px', overflow: 'hidden' },
    cardImg: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
    cardCategoryBadge: { position: 'absolute', bottom: '10px', left: '10px', backgroundColor: '#0ea5e9', color: '#fff', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700' },
    cardContent: { padding: '18px' },
    cardTitle: { fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '6px' },
    cardDesc: { fontSize: '13px', color: '#64748b', lineHeight: '1.6', marginBottom: '16px' },
    cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f1f5f9', paddingTop: '14px' },
    cardPriceLabel: { fontSize: '11px', color: '#94a3b8', marginBottom: '2px' },
    cardPrice: { fontSize: '18px', fontWeight: '800', color: '#0f172a' },
    cardBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    empty: { textAlign: 'center', padding: '60px', backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0' },
    emptyTitle: { fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' },
    emptyDesc: { fontSize: '14px', color: '#64748b', marginBottom: '20px' },
    emptyBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    footer: { backgroundColor: '#0f172a', padding: '40px 0 0' },
    footerInner: { maxWidth: '1200px', margin: '0 auto', padding: '0 32px' },
    footerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.08)' },
    footerDesc: { fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: '8px' },
    footerLinks: { display: 'flex', gap: '24px' },
    footerLink: { fontSize: '14px', color: 'rgba(255,255,255,0.45)', cursor: 'pointer' },
    footerBottom: { padding: '20px 0' },
    footerCopy: { fontSize: '13px', color: 'rgba(255,255,255,0.25)' },
};

export default AllServices;