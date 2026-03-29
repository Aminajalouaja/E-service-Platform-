import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AboutPage = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [form, setForm] = useState({ nom: '', email: '', message: '' });
    const [sent, setSent] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

   const team = [
  { name: 'Youssef ', role: 'CEO & Founder', desc: '15 years of IT experience. Passionate about making technology accessible to everyone.', avatar: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { name: 'Nadia ', role: 'Head of Engineering', desc: 'Full-stack developer and cybersecurity expert with certifications from MIT.', avatar: 'https://randomuser.me/api/portraits/women/65.jpg' },
  { name: 'Karim ', role: 'Lead IT Consultant', desc: 'Network and infrastructure specialist. Has managed over 200 corporate IT setups.', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Sara ', role: 'Customer Success Manager', desc: 'Dedicated to ensuring every client gets the best possible service experience.', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
];

    const imgStyle = {width: '60px',height: '60px',objectFit: 'contain'};
    const values = [
  {
    icon: <img src="https://cdn-icons-png.flaticon.com/512/190/190411.png" style={imgStyle} />,
    title: 'Excellence',
    desc: 'We never settle for good enough. Every service we deliver is held to the highest standard.'
  },
  {
    icon: <img src="https://cdn-icons-png.flaticon.com/512/1077/1077114.png" style={imgStyle} />,
    title: 'Trust',
    desc: 'We build long-term relationships with our clients based on transparency and reliability.'
  },
  {
    icon: <img src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png" style={imgStyle} />,
    title: 'Innovation',
    desc: 'We stay ahead of technology trends to bring our clients the most modern solutions.'
  },
  {
    icon: <img src="https://cdn-icons-png.flaticon.com/512/3059/3059518.png" style={imgStyle} />,
    title: 'Client First',
    desc: 'Every decision we make is guided by what is best for our clients and their success.'
  },
  {
    icon: <img src="https://cdn-icons-png.flaticon.com/512/921/921347.png" style={imgStyle} />,
    title: 'Community',
    desc: 'We are proud to serve Morocco and committed to growing the local tech ecosystem.'
  },
  {
    icon: <img src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png" style={imgStyle} />,
    title: 'Integrity',
    desc: 'We do what we say we will do, always acting with honesty and professional ethics.'
  }
];
    const milestones = [
        { year: '2018', title: 'Founded', desc: 'TechServ was founded in Casablanca with a team of 3 IT experts.' },
        { year: '2020', title: '100 Clients', desc: 'Reached our first 100 satisfied clients milestone during the pandemic.' },
        { year: '2022', title: 'Expanded', desc: 'Opened offices in Rabat and Marrakech to serve more of Morocco.' },
        { year: '2024', title: 'Platform Launch', desc: 'Launched our e-services platform to connect clients with IT experts nationwide.' },
        { year: '2026', title: 'Today', desc: '500+ clients, 80+ experts and growing every month across Morocco.' },
    ];

    useEffect(() => {
      const hash = window.location.hash;
      if (hash === '#contact') {
        setTimeout(() => {
          const element = document.getElementById('contact');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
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
                        <span style={s.navLink} onClick={() => navigate('/all-services')}>Services</span>
                        <span style={s.navLinkActive}>About</span>
                        <a href="/#plans" style={s.navLink}>Plans</a>
                        <a href="/#faq" style={s.navLink}>FAQ</a>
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
                    <p style={s.eyebrow}>About ServiceHub</p>
                    <h1 style={s.heroTitle}>We Make IT Simple<br />for <span style={s.heroAccent}>Every Business</span></h1>
                    <p style={s.heroDesc}>
                        Founded in 2018 in Casablanca, ServiceHub has grown into Morocco's leading IT services platform, 
                        connecting businesses with certified technology experts.
                    </p>
                </div>
            </div>

            {/* Mission */}
            <section style={s.missionSection}>
                <div style={s.sectionInner}>
                    <div style={s.missionGrid}>
                        <div style={s.missionLeft}>
                            <p style={s.sectionEyebrow}>Our Mission</p>
                            <h2 style={s.sectionTitle}>Making Technology Accessible to All</h2>
                            <p style={s.missionText}>
                                At ServiceHub, we believe that every business — regardless of size — deserves access to high-quality IT support and expertise. 
                                Our mission is to bridge the gap between businesses and certified IT professionals, making technology simple, reliable and affordable.
                            </p>
                            <p style={s.missionText}>
                                We started with a simple idea: what if getting IT help was as easy as ordering online? 
                                Today, we've made that vision a reality for over 500 clients across Morocco.
                            </p>
                            <button style={s.missionBtn} onClick={() => navigate('/register')}>Join ServiceHub Today →</button>
                        </div>
                        <div style={s.missionRight}>
                            <div style={s.missionStats}>
                                {[
                                    { value: '2018', label: 'Founded' },
                                    { value: '500+', label: 'Happy Clients' },
                                    { value: '80+', label: 'IT Experts' },
                                    { value: '3', label: 'Cities' },
                                ].map((stat, i) => (
                                    <div key={i} style={s.missionStat}>
                                        <div style={s.missionStatValue}>{stat.value}</div>
                                        <div style={s.missionStatLabel}>{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* /* Values */ }
            <section style={s.valuesSection}>
                <div style={s.sectionInner}>
                    <p style={s.sectionEyebrow}>What We Stand For</p>
                    <h2 style={s.sectionTitle}>Our Core Values</h2>
                    <p style={s.sectionSubtitle}>The principles that guide everything we do at ServiceHub</p>
                    <div style={s.valuesGrid}>

                        {values.map((v, i) => (
                            <div key={i} style={s.valueCard}>
                                <div style={s.valueIcon}>{v.icon}</div>
                                <h3 style={s.valueTitle}>{v.title}</h3>
                                <p style={s.valueDesc}>{v.desc}</p>
                            </div>
                        ))}


                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section style={s.timelineSection}>
                <div style={s.sectionInner}>
                    <p style={{ ...s.sectionEyebrow, color: '#7dd3fc' }}>Our Journey</p>
                    <h2 style={{ ...s.sectionTitle, color: '#fff' }}>How We Got Here</h2>
                    <p style={{ ...s.sectionSubtitle, color: 'rgba(255,255,255,0.5)' }}>From a small startup to Morocco's leading IT services platform</p>
                    <div style={s.timeline}>
                        {milestones.map((m, i) => (
                            <div key={i} style={s.timelineItem}>
                                <div style={s.timelineYear}>{m.year}</div>
                                <div style={s.timelineDot} />
                                <div style={s.timelineContent}>
                                    <h4 style={s.timelineTitle}>{m.title}</h4>
                                    <p style={s.timelineDesc}>{m.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section style={s.teamSection}>
                <div style={s.sectionInner}>
                    <p style={s.sectionEyebrow}>The People Behind ServiceHub</p>
                    <h2 style={s.sectionTitle}>Meet Our Team</h2>
                    <p style={s.sectionSubtitle}>Passionate IT experts dedicated to your success</p>
                    <div style={s.teamGrid}>
                        {team.map((member, i) => (
                            <div key={i} style={s.teamCard}>
                                <div style={s.teamAvatarContainer}>
                                    <img src={member.avatar} alt={member.name} referrerPolicy="no-referrer" style={s.teamAvatarImg} />
                                </div>
                                <h3 style={s.teamName}>{member.name}</h3>
                                <p style={s.teamRole}>{member.role}</p>
                                <p style={s.teamDesc}>{member.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" style={s.contactSection}>
                <div style={s.sectionInner}>
                    <div style={s.contactGrid}>
                        <div style={s.contactLeft}>
                            <p style={s.sectionEyebrow}>Get In Touch</p>
                            <h2 style={s.sectionTitle} >Contact Us</h2>
                            <p style={s.contactDesc}>Have a question or want to discuss your IT needs? We'd love to hear from you.</p>
                            <div style={s.contactInfoList}>
                                <div style={s.contactInfoItem}>
                                    <span style={s.contactInfoIcon}>📍</span>
                                    <div>
                                        <div style={s.contactInfoTitle}>Address</div>
                                        <div style={s.contactInfoValue}>123 Tech Street, Safi, Morocco</div>
                                    </div>
                                </div>
                                <div style={s.contactInfoItem}>
                                    <span style={s.contactInfoIcon}>📞</span>
                                    <div>
                                        <div style={s.contactInfoTitle}>Phone</div>
                                        <div style={s.contactInfoValue}>+212 512 345 678</div>
                                    </div>
                                </div>
                                <div style={s.contactInfoItem}>
                                    <span style={s.contactInfoIcon}>📧</span>
                                    <div>
                                        <div style={s.contactInfoTitle}>Email</div>
                                        <div style={s.contactInfoValue}>contact@ServiceHub.ma</div>
                                    </div>
                                </div>
                                <div style={s.contactInfoItem}>
                                    <span style={s.contactInfoIcon}>🕐</span>
                                    <div>
                                        <div style={s.contactInfoTitle}>Hours</div>
                                        <div style={s.contactInfoValue}>Mon-Fri 9am-6pm, Sat 9am-2pm</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={s.contactRight}>
                            {sent ? (
                                <div style={s.sentMsg}>
                                    <div style={s.sentIcon}>✅</div>
                                    <h3 style={s.sentTitle}>Message Sent!</h3>
                                    <p style={s.sentDesc}>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                    <button style={s.sentBtn} onClick={() => setSent(false)}>Send Another</button>
                                </div>
                            ) : (
                                <div style={s.contactForm}>
                                    <h3 style={s.formTitle}>Send us a message</h3>
                                    <form onSubmit={handleSubmit}>
                                        <div style={s.formGroup}>
                                            <label style={s.formLabel}>Full Name</label>
                                            <input type="text" name="nom" value={form.nom} onChange={handleChange} style={s.formInput} placeholder="Your full name" required />
                                        </div>
                                        <div style={s.formGroup}>
                                            <label style={s.formLabel}>Email</label>
                                            <input type="email" name="email" value={form.email} onChange={handleChange} style={s.formInput} placeholder="your@email.com" required />
                                        </div>
                                        <div style={s.formGroup}>
                                            <label style={s.formLabel}>Message</label>
                                            <textarea name="message" value={form.message} onChange={handleChange} style={s.formTextarea} placeholder="Tell us about your IT needs..." rows={5} required />
                                        </div>
                                        <button type="submit" style={s.formBtn}>Send Message →</button>
                                    </form>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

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
                            <span style={s.footerLink} onClick={() => navigate('/all-services')}>Services</span>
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

const s= {
    page: { fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif", backgroundColor: '#ffffff', color: '#1a1a2e', overflowX: 'hidden' },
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
    heroBanner: { background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)', padding: '80px 32px' },
    heroBannerInner: { maxWidth: '700px', margin: '0 auto', textAlign: 'center' },
    eyebrow: { color: '#7dd3fc', fontSize: '13px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px' },
    heroTitle: { fontSize: '48px', fontWeight: '800', color: '#ffffff', letterSpacing: '-1.5px', lineHeight: '1.1', marginBottom: '20px' },
    heroAccent: { color: '#0ea5e9' },
    heroDesc: { fontSize: '17px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', maxWidth: '580px', margin: '0 auto' },
    missionSection: { padding: '90px 0', backgroundColor: '#ffffff' },
    sectionInner: { maxWidth: '1200px', margin: '0 auto', padding: '0 32px' },
    missionGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' },
    missionLeft: {},
    sectionEyebrow: { color: '#0ea5e9', fontSize: '12px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' },
    sectionTitle: { fontSize: '36px', fontWeight: '800', color: '#0f172a', letterSpacing: '-1px', marginBottom: '12px', textAlign: 'center' },
    sectionSubtitle: { fontSize: '16px', color: '#64748b', textAlign: 'center', maxWidth: '520px', margin: '0 auto 52px', lineHeight: '1.6' },
    missionText: { fontSize: '16px', color: '#475569', lineHeight: '1.8', marginBottom: '16px' },
    missionBtn: { marginTop: '8px', backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '13px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
    missionRight: {},
    missionStats: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
    missionStat: { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '28px', textAlign: 'center' },
    missionStatValue: { fontSize: '40px', fontWeight: '800', color: '#0ea5e9', letterSpacing: '-1px', marginBottom: '6px' },
    missionStatLabel: { fontSize: '14px', color: '#64748b', fontWeight: '500' },
    valuesSection: { padding: '90px 0', backgroundColor: '#f8fafc' },
    valuesGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px' },
    valueCard: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '28px' },
    valueIcon: { marginBottom: '16px', display: 'block' },
    valueTitle: { fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' },
    valueDesc: { fontSize: '14px', color: '#64748b', lineHeight: '1.6' },
    timelineSection: { padding: '90px 0', background: 'linear-gradient(135deg,#0f172a 0%,#1e293b 100%)' },
    timeline: { position: 'relative', maxWidth: '800px', margin: '0 auto' },
    timelineItem: { display: 'flex', gap: '24px', alignItems: 'flex-start', marginBottom: '32px', position: 'relative' },
    timelineYear: { fontSize: '18px', fontWeight: '800', color: '#0ea5e9', minWidth: '64px', paddingTop: '4px' },
    timelineDot: { width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#0ea5e9', flexShrink: 0, marginTop: '8px', boxShadow: '0 0 12px rgba(14,165,233,0.5)' },
    timelineContent: { flex: 1, backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px 20px' },
    timelineTitle: { fontSize: '15px', fontWeight: '700', color: '#ffffff', marginBottom: '4px' },
    timelineDesc: { fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' },
    teamSection: { padding: '90px 0', backgroundColor: '#ffffff' },
    teamGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '24px' },
    teamCard: { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '28px', textAlign: 'center' },
    teamAvatarContainer: { width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 16px', border: '3px solid #0ea5e9' },
    teamAvatarImg: { width: '100%', height: '100%', objectFit: 'cover' },
    teamName: { fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' },
    teamRole: { fontSize: '13px', color: '#0ea5e9', fontWeight: '600', marginBottom: '12px' },
    teamDesc: { fontSize: '13px', color: '#64748b', lineHeight: '1.6' },
    contactSection: { padding: '90px 0', backgroundColor: '#f8fafc' },
    contactGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' },
    contactLeft: {},
    contactDesc: { fontSize: '16px', color: '#64748b', lineHeight: '1.7', marginBottom: '32px' },
    contactInfoList: { display: 'flex', flexDirection: 'column', gap: '20px' },
    contactInfoItem: { display: 'flex', alignItems: 'flex-start', gap: '16px' },
    contactInfoIcon: { fontSize: '20px', width: '40px', height: '40px', backgroundColor: '#e0f2fe', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    contactInfoTitle: { fontSize: '12px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' },
    contactInfoValue: { fontSize: '14px', color: '#0f172a', fontWeight: '500' },
    contactRight: {},
    contactForm: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '36px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' },
    formTitle: { fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '24px' },
    formGroup: { marginBottom: '16px' },
    formLabel: { display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: '600', color: '#475569' },
    formInput: { width: '100%', padding: '12px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', backgroundColor: '#f8fafc' },
    formTextarea: { width: '100%', padding: '12px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit', backgroundColor: '#f8fafc' },
    formBtn: { width: '100%', padding: '14px', backgroundColor: '#0ea5e9', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', marginTop: '8px' },
    sentMsg: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '60px 36px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' },
    sentIcon: { fontSize: '48px', marginBottom: '16px' },
    sentTitle: { fontSize: '22px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' },
    sentDesc: { fontSize: '15px', color: '#64748b', lineHeight: '1.6', marginBottom: '24px' },
    sentBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    footer: { backgroundColor: '#0f172a', padding: '40px 0 0' },
    footerInner: { maxWidth: '1200px', margin: '0 auto', padding: '0 32px' },
    footerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.08)' },
    footerDesc: { fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginTop: '8px' },
    footerLinks: { display: 'flex', gap: '24px' },
    footerLink: { fontSize: '14px', color: 'rgba(255,255,255,0.45)', cursor: 'pointer' },
    footerBottom: { padding: '20px 0' },
    footerCopy: { fontSize: '13px', color: 'rgba(255,255,255,0.25)' },
    
};

export default AboutPage;
