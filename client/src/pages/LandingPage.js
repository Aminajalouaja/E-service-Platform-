import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
   const navigate = useNavigate();
const [activeFaq, setActiveFaq] = useState(null);
const [dropdownOpen, setDropdownOpen] = useState(false);
const { user, logout } = useAuth();

    const stats = [
        { value: '500+', label: 'Happy Clients' },
        { value: '80+', label: 'IT Experts' },
        { value: '99%', label: 'Satisfaction' },
        { value: '24/7', label: 'Support' },
    ];

    const whyUs = [
    {
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
        title: 'Fast Response',
        desc: 'We respond to all requests within 2 hours, guaranteed.'
    },
    {
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
        title: 'Secure & Reliable',
        desc: 'Your data and systems are in safe, certified hands.'
    },
    {
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>,
        title: 'Expert Team',
        desc: 'Certified professionals with years of IT experience.'
    },
    {
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
        title: 'Cost Effective',
        desc: 'Transparent pricing with no hidden fees or surprises.'
    },
];


    const previewServices = [
        { icon: '💻', title: 'IT Technical Support', desc: 'Expert assistance for all your technical issues, hardware and software.', price: '150 MAD', category: 'IT Support', img: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=220&fit=crop' },
        { icon: '🌐', title: 'Network Setup', desc: 'Professional configuration of your local network, WiFi and infrastructure.', price: '300 MAD', category: 'Network', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=220&fit=crop' },
        { icon: '🌍', title: 'Website Development', desc: 'Custom websites and web applications built to your specifications.', price: '1500 MAD', category: 'Web', img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=220&fit=crop' },
    ];



    const plans = [
        { name: 'Basic', price: '99', features: ['IT Technical Support', 'Email Support', '8/5 Availability', '2hr Response Time', '1 Device'], highlighted: false },
        { name: 'Standard', price: '199', features: ['Everything in Basic', 'Phone Support', '24/7 Availability', '1hr Response Time', '5 Devices', 'Monthly Security Check'], highlighted: true },
        { name: 'Premium', price: '399', features: ['Everything in Standard', 'Dedicated Expert', '24/7 Priority Support', '30min Response', 'Unlimited Devices', 'Weekly Security Audit'], highlighted: false },
    ];

    const testimonials = [
    { 
        name: 'Ahmed Benali', 
        role: 'CEO, TechCorp', 
        text: 'TechServ resolved our network issues in under an hour. Incredible service and very professional team.', 
        rating: 5,
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg' // add image URL here
    },
    { 
        name: 'Sara Moussaoui', 
        role: 'Manager, StartupMA', 
        text: 'The cybersecurity audit found critical vulnerabilities we never knew about. Worth every dirham!', 
        rating: 5,
        avatar: 'https://randomuser.me/api/portraits/women/45.jpg' 
    },
    { 
        name: 'Karim Idrissi', 
        role: 'Director, DataHub', 
        text: 'Outstanding web development service. Delivered exactly what we needed, on time and on budget.', 
        rating: 5,
        avatar: 'https://randomuser.me/api/portraits/men/55.jpg' 
    },
];

    const steps = [
        { number: '01', title: 'Register', desc: 'Create your free account in under 2 minutes' },
        { number: '02', title: 'Request', desc: 'Browse services and submit your request' },
        { number: '03', title: 'Get Served', desc: 'Our expert handles your issue and invoices you' },
    ];


    const faqs = [
        { q: 'How quickly will my request be handled?', a: 'We guarantee a response within 2 hours for Standard plans and 30 minutes for Premium. Basic requests are handled within 4 hours during business hours.' },
        { q: 'Can I cancel my subscription at any time?', a: 'Yes, you can cancel your subscription at any time. There are no long-term commitments or cancellation fees.' },
        { q: 'Do you offer on-site support?', a: 'Yes! We offer both remote and on-site IT support depending on the nature of the issue and your location in Morocco.' },
        { q: 'What payment methods do you accept?', a: 'We accept credit/debit cards, bank transfers, and PayPal. All payments are processed securely.' },
        { q: 'Is my data safe with TechServ?', a: 'Absolutely. We follow strict data protection protocols and are fully compliant with data privacy regulations.' },
    ];

    return (
    <div>
        <nav style={s.navbar}>
    <div style={s.navInner}>

        {/* Logo - LEFT */}
     
<div style={s.logo} onClick={() => navigate('/')}>
    <img 
        src="logooo.png" 
        alt="ServiceHub Logo" 
        style={{ width: '60px', height: '60px', marginRight: '8px' }} 
    />
    <span style={s.logoText}>ServiceHub</span>
</div>

        {/* Nav links - CENTER */}
        <div style={s.navLinks}>
            <span style={s.navLink} onClick={() => navigate('/all-services')}>Services</span>
            <span style={s.navLink} onClick={() => document.getElementById('why')?.scrollIntoView()}>Why Us</span>
            <span style={s.navLink} onClick={() => document.getElementById('plans')?.scrollIntoView()}>Plans</span>
            <span style={s.navLink} onClick={() => document.getElementById('how')?.scrollIntoView()}>How It Works</span>
            <span style={s.navLink} onClick={() => navigate('/about')}>About</span>
            <span style={s.navLink} onClick={() => document.getElementById('faq')?.scrollIntoView()}>FAQ</span>
        </div>

        {/* User menu or Login buttons - RIGHT */}
        <div style={s.navActions}>
            {user ? (
                <div style={s.userMenu}>
                    <button
                        style={s.userMenuBtn}
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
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
}}>
     Dashboard
</button>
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
                    <button style={s.heroBtnPrimary} onClick={() => user ? navigate('/dashboard') : navigate('/register')}>
    {user ? 'Go to Dashboard' : 'Get Started'}
</button>
                </>
            )}
        </div>

    </div>
</nav>

   


<section style={s.hero}>
    <div style={s.heroContent}>
        <p style={s.heroEyebrow}>Professional IT Services</p>
        <h1 style={s.heroTitle}>IT Services at your<br /><span style={s.heroAccent}>fingertips</span></h1>
        <p style={s.heroDesc}>Connect with certified IT experts for technical support, cybersecurity, web development and more. Fast, reliable, professional service across Morocco.</p>
        <div style={s.heroSearch}>
            <div style={s.heroSearchBox}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input type="text" placeholder="Search for a service..." style={s.heroSearchInput} />
            </div>
            <button style={s.heroSearchBtn} onClick={() => navigate('/all-services')}>Search</button>
        </div>
        <div style={s.heroTags}>
            {['IT Support', 'Network', 'Cybersecurity', 'Web Dev', 'Data'].map(tag => (
                <span key={tag} style={s.heroTag} onClick={() => navigate('/all-services')}>{tag}</span>
            ))}
        </div>
    </div>
</section>

            <section style={s.statsSection}>
                <div style={s.statsInner}>
                    {stats.map((stat, i) => (
                        <div key={i} style={s.statItem}>
                            <div style={s.statValue}>{stat.value}</div>
                            <div style={s.statLabel}>{stat.label}</div>
                            {i < stats.length - 1 && <div style={s.statDivider} />}
                        </div>
                    ))}
                </div>
            </section>

            <section id="why" style={s.section}>
                <div style={s.sectionInner}>
                    <p style={s.sectionEyebrow}>Our Advantages</p>
                    <h2 style={s.sectionTitle}>Why Choose Us</h2>
                    <p style={s.sectionSubtitle}>We deliver fast, secure and professional IT services tailored to your needs</p>
                    <div style={s.whyGrid}>
                        {whyUs.map((item, i) => (
                            <div key={i} style={s.whyCard}>
                                <div style={s.whyIcon}>{item.icon}</div>
                                <h3 style={s.whyTitle}>{item.title}</h3>
                                <p style={s.whyDesc}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={s.servicesSection}>
                <div style={s.sectionInner}>
                    <p style={s.sectionEyebrow}>What We Offer</p>
                    <h2 style={s.sectionTitle}>Our Core Services</h2>
                    <p style={s.sectionSubtitle}>Comprehensive IT solutions for businesses and individuals</p>
                    <div style={s.servicesGrid}>
                        {previewServices.map((service, i) => (
                            <div key={i} style={s.serviceCard}>
                                <div style={s.serviceImgWrapper}>
                                    <img src={service.img} alt={service.title} style={s.serviceImg} />
                                    <div style={s.serviceImgOverlay} />
                                    <span style={s.serviceCategoryTag}>{service.category}</span>
                                </div>
                                <div style={s.serviceContent}>
                                    <h3 style={s.serviceTitle}>{service.title}</h3>
                                    <p style={s.serviceDesc}>{service.desc}</p>
                                    <div style={s.serviceFooter}>
                                        <span style={s.servicePrice}>From {service.price}</span>
<button style={s.serviceBtn} onClick={() => user ? navigate('/services') : navigate('/register')}>
    {user ? 'View Services →' : 'Request →'}
</button>                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={s.viewAllWrapper}>
                        <button style={s.viewAllBtn} onClick={() => navigate('/all-services')}>View All Services →</button>
                    </div>
                </div>
            </section>

            <section id="plans" style={s.plansSection}>
                <div style={s.sectionInner}>
                    <p style={s.sectionEyebrow}>Pricing</p>
                    <h2 style={s.sectionTitle}>Service Plans</h2>
                    <p style={s.sectionSubtitle}>Choose the plan that fits your needs and budget</p>
                    <div style={s.plansGrid}>
                        {plans.map((plan, i) => (
                            <div key={i} className={`plan-card \${plan.highlighted ? 'highlighted' : ''}`} style={plan.highlighted ? { ...s.planCard, ...s.planCardHL } : s.planCard}>
                                {plan.highlighted && <div style={s.planBadge}>Most Popular</div>}
                                <h3 style={plan.highlighted ? { ...s.planName, color: '#fff' } : s.planName}>{plan.name}</h3>
                                <div style={s.planPriceRow}>
                                    <span style={plan.highlighted ? { ...s.planCurrency, color: '#7dd3fc' } : s.planCurrency}>MAD</span>
                                    <span style={plan.highlighted ? { ...s.planPrice, color: '#fff' } : s.planPrice}>{plan.price}</span>
                                    <span style={plan.highlighted ? { ...s.planPeriod, color: 'rgba(255,255,255,0.6)' } : s.planPeriod}>/mo</span>
                                </div>
                                <div style={s.planDivider} />
                                <ul style={s.planFeatures}>
                                    {plan.features.map((f, j) => (
                                        <li key={j} style={plan.highlighted ? { ...s.planFeature, color: 'rgba(255,255,233,0.85)' } : s.planFeature}>
                                            <span style={plan.highlighted ? { ...s.planCheck, color: '#7dd3fc' } : s.planCheck}>✓</span>{f}
                                        </li>
                                    ))}
                                </ul>
                                <button style={plan.highlighted ? s.planBtnHL : s.planBtn} onClick={() => user ? navigate('/services') : navigate('/register')}>Get Started</button>
                            </div>
                        ))}
                        
                        <style>{`
                          .plan-card {
                            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                          }
                          .plan-card:hover {
                            transform: translateY(-8px) scale(1.02);
                            box-shadow: 0 25px 50px rgba(0,0,0,0.2);
                          }
                          .plan-card.highlighted:hover {
                            transform: translateY(-12px) scale(1.04);
                            box-shadow: 0 30px 60px rgba(14,165,233,0.4);
                          }
                        `}</style>
                    </div>
                </div>
            </section>

           <section style={s.testimonialsSection}>
    <div style={s.sectionInner}>
        <p style={s.sectionEyebrow}>Testimonials</p>
        <h2 style={s.sectionTitle}>What Our Clients Say</h2>
        <p style={s.sectionSubtitle}>Don't take our word for it — hear from our satisfied clients</p>
        <div style={s.testimonialsGrid}>
            {testimonials.map((t, i) => (
                <div key={i} style={s.testimonialCard}>
                    <div style={s.stars}>{'★'.repeat(t.rating)}</div>
                    <p style={s.testimonialText}>"{t.text}"</p>
                    <div style={s.testimonialAuthor}>
                        <div style={s.avatar}>
                            <img 
                                src={t.avatar} 
                                alt={t.name} 
                                style={{ width: '50px', height: '50px', borderRadius: '50%' }} 
                            />
                        </div>
                        <div>
                            <div style={s.testimonialName}>{t.name}</div>
                            <div style={s.testimonialRole}>{t.role}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
</section>

            <section id="how" style={s.howSection}>
                <div style={s.sectionInner}>
                    <p style={{ ...s.sectionEyebrow, color: '#7dd3fc' }}>Process</p>
                    <h2 style={{ ...s.sectionTitle, color: '#fff' }}>How It Works</h2>
                    <p style={{ ...s.sectionSubtitle, color: 'rgba(255,255,255,0.5)' }}>Get your IT issue resolved in 3 simple steps</p>
                    <div style={s.stepsGrid}>
                        {steps.map((step, i) => (
                            <div key={i} style={s.stepCard}>
                                <div style={s.stepNumber}>{step.number}</div>
                                <div style={s.stepIconCircle}>{step.icon}</div>
                                <h3 style={s.stepTitle}>{step.title}</h3>
                                <p style={s.stepDesc}>{step.desc}</p>
                                {i < steps.length - 1 && <div style={s.stepConnector}>→</div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="faq" style={s.faqSection}>
                <div style={{ ...s.sectionInner, maxWidth: '800px' }}>
                    <p style={s.sectionEyebrow}>FAQ</p>
                    <h2 style={s.sectionTitle}>Frequently Asked Questions</h2>
                    <p style={s.sectionSubtitle}>Everything you need to know about ServiceHub</p>
                    <div style={s.faqList}>
                        {faqs.map((faq, i) => (
                            <div key={i} style={s.faqItem}>
                                <button style={s.faqQuestion} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                                    <span>{faq.q}</span>
                                    <span style={s.faqIcon}>{activeFaq === i ? '−' : '+'}</span>
                                </button>
                                {activeFaq === i && <div style={s.faqAnswer}>{faq.a}</div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={s.ctaSection}>
                <div style={s.ctaInner}>
                    <h2 style={s.ctaTitle}>Ready to get started?</h2>
                    <p style={s.ctaSubtitle}>Join hundreds of clients who trust ServiceHub for their IT needs</p>
                    <div style={s.ctaBtns}>
                        <button style={s.ctaBtnPrimary} onClick={() => user ? navigate('/dashboard') : navigate('/register')}>
    {user ? 'Go to Dashboard' : 'Create Free Account'}
</button>
<button style={s.heroBtnSecondary} onClick={() => navigate('/all-services')}>Browse Services →</button>                    </div>
                </div>
            </section>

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
                            <p style={s.footerBrandDesc}>Professional IT services platform connecting clients with certified experts across Morocco.</p>
                        </div>
                        <div style={s.footerCol}>
                            <h4 style={s.footerColTitle}>Services</h4>
                            <span style={s.footerColLink} onClick={() => navigate('/all-services')}>All Services</span>
                            <span style={s.footerColLink} onClick={() => navigate('/all-services')}>IT Support</span>
                            <span style={s.footerColLink} onClick={() => navigate('/all-services')}>Cybersecurity</span>
                            <span style={s.footerColLink} onClick={() => navigate('/all-services')}>Web Development</span>
                        </div>
                        <div style={s.footerCol}>
                            <h4 style={s.footerColTitle}>Company</h4>
                            <span style={s.footerColLink} onClick={() => navigate('/about')}>About Us</span>

                            <span style={s.footerColLink} onClick={() => { window.scrollTo(0,0); document.getElementById('plans')?.scrollIntoView(); }}>Pricing</span>
<span style={s.footerColLink} onClick={() => document.getElementById('faq')?.scrollIntoView()}>FAQ</span>
<span style={s.footerColLink} onClick={() => document.getElementById('how')?.scrollIntoView()}>How It Works</span>
                        </div>
                        <div style={s.footerCol}>
                            <h4 style={s.footerColTitle}>Account</h4>
                            <span style={s.footerColLink} onClick={() => navigate('/login')}>Login</span>
                            <span style={s.footerColLink} onClick={() => user ? navigate('/services') : navigate('/register')}>Register</span>
                            <span style={s.footerColLink} onClick={() => navigate('/dashboard')}>Dashboard</span>
                        </div>
                    </div>
                    <div style={s.footerBottom}>
                        <p style={s.footerCopy}>© 2026 ServiceHub. All rights reserved.</p>
                        <div style={s.footerBottomLinks}>
                            <span style={s.footerBottomLink}>Privacy Policy</span>
<span style={s.footerBottomLink}>Terms of Service</span>
                            <span style={s.footerBottomLink} onClick={() => navigate('/about#contact')}>Contact</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const s = {
    page: { fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif", backgroundColor: '#ffffff', color: '#1a1a2e', overflowX: 'hidden' },
    navbar: { position: 'sticky', top: 0, zIndex: 100, backgroundColor: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #f0f0f0' },
    navInner: { maxWidth: '1200px', margin: '0 auto', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    logo: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' },
    logoIcon: { fontSize: '20px' },
    logoText: { fontSize: '18px', fontWeight: '700', color: '#1a1a2e', letterSpacing: '-0.5px' },
    navLinks: { display: 'flex', gap: '28px', alignItems: 'center' },
    navLink: { color: '#555', textDecoration: 'none', fontSize: '14px', fontWeight: '500', cursor: 'pointer' },
    navActions: { display: 'flex', gap: '10px', alignItems: 'center' },
    navLoginBtn: { backgroundColor: 'transparent', color: '#1a1a2e', border: '1.5px solid #e0e0e0', padding: '8px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    navRegisterBtn: { backgroundColor: '#0ea5e9', color: '#ffffff', border: 'none', padding: '8px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    hero: { background: 'linear-gradient(160deg, #0f172a 0%, #0c1628 60%, #0a1929 100%)', padding: '90px 32px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' },
heroContent: { maxWidth: '720px', margin: '0 auto', position: 'relative', zIndex: 2 },
heroEyebrow: { color: '#38bdf8', fontSize: '13px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px', display: 'block' },
heroTitle: { fontSize: '58px', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-2px', color: '#ffffff', marginBottom: '20px' },
heroAccent: { color: '#38bdf8' },
heroDesc: { fontSize: '16px', color: 'rgba(255,255,255,0.55)', lineHeight: '1.7', marginBottom: '36px', maxWidth: '520px', margin: '0 auto 36px' },
heroSearch: { display: 'flex', gap: '0', backgroundColor: '#fff', borderRadius: '12px', padding: '6px', maxWidth: '520px', margin: '0 auto 20px', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' },
heroSearchBox: { display: 'flex', alignItems: 'center', gap: '10px', flex: 1, padding: '8px 12px' },
heroSearchInput: { border: 'none', outline: 'none', fontSize: '14px', color: '#0f172a', width: '100%', backgroundColor: 'transparent' },
heroSearchBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', whiteSpace: 'nowrap' },
heroTags: { display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' },
heroTag: { backgroundColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.12)', padding: '6px 14px', borderRadius: '100px', fontSize: '13px', cursor: 'pointer', fontWeight: '500' },
heroBtns: { display: 'flex', gap: '12px' },
heroBtnPrimary: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '13px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
heroBtnSecondary: { backgroundColor: 'transparent', color: '#0f172a', border: '1.5px solid #e2e8f0', padding: '13px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
heroRight: { flex: '0 0 480px' },
heroImgWrapper: { position: 'relative', borderRadius: '20px', overflow: 'hidden' },
heroImg: { width: '100%', height: '360px', objectFit: 'cover', display: 'block' },
heroImgOverlay: { position: 'absolute', inset: 0 },
    
    statsSection: { backgroundColor: '#f8fafc', borderTop: '1px solid #f0f4f8', borderBottom: '1px solid #f0f4f8' },
    statsInner: { maxWidth: '1200px', margin: '0 auto', padding: '40px 32px', display: 'flex', justifyContent: 'space-around', alignItems: 'center' },
    statItem: { textAlign: 'center', position: 'relative', flex: 1 },
    statValue: { fontSize: '38px', fontWeight: '800', color: '#0ea5e9', letterSpacing: '-1px', marginBottom: '4px' },
    statLabel: { fontSize: '14px', color: '#64748b', fontWeight: '500' },
    statDivider: { position: 'absolute', right: 0, top: '10%', height: '80%', width: '1px', backgroundColor: '#e2e8f0' },
    section: { padding: '90px 0', backgroundColor: '#ffffff' },
    servicesSection: { padding: '90px 0', backgroundColor: '#f8fafc' },
    plansSection: { padding: '90px 0', backgroundColor: '#ffffff' },
    testimonialsSection: { padding: '90px 0', backgroundColor: '#f8fafc' },
    faqSection: { padding: '90px 0', backgroundColor: '#ffffff' },
    sectionInner: { maxWidth: '1200px', margin: '0 auto', padding: '0 32px' },
    sectionEyebrow: { color: '#0ea5e9', fontSize: '12px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: '12px' },
    sectionTitle: { fontSize: '36px', fontWeight: '800', color: '#0f172a', letterSpacing: '-1px', textAlign: 'center', marginBottom: '12px' },
    sectionSubtitle: { fontSize: '16px', color: '#64748b', textAlign: 'center', maxWidth: '520px', margin: '0 auto 52px', lineHeight: '1.6' },
    whyGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '24px' },
    whyCard: { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '28px 24px' },
    whyIcon: { width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#0f172a', color: '#0ea5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' },
    whyTitle: { fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' },
    whyDesc: { fontSize: '14px', color: '#64748b', lineHeight: '1.6' },
    servicesGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px', marginBottom: '40px' },
    serviceCard: { backgroundColor: '#ffffff', borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' },
    serviceImgWrapper: { position: 'relative', height: '200px', overflow: 'hidden' },
    serviceImg: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
    serviceImgOverlay: { position: 'absolute', inset: 0, background: 'linear-gradient(to bottom,transparent 30%,rgba(15,23,42,0.6) 100%)' },
    serviceCategoryTag: { position: 'absolute', top: '12px', left: '12px', backgroundColor: '#0ea5e9', color: '#fff', padding: '3px 10px', borderRadius: '100px', fontSize: '11px', fontWeight: '700', zIndex: 2 },
    serviceContent: { padding: '24px' },
    serviceTitle: { fontSize: '17px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' },
    serviceDesc: { fontSize: '14px', color: '#64748b', lineHeight: '1.6', marginBottom: '16px' },
    serviceFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    servicePrice: { fontSize: '16px', fontWeight: '700', color: '#0f172a' },
    serviceBtn: { backgroundColor: 'transparent', color: '#0ea5e9', border: 'none', padding: '0', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
    viewAllWrapper: { textAlign: 'center' },
    viewAllBtn: { backgroundColor: 'transparent', color: '#0ea5e9', border: '2px solid #0ea5e9', padding: '12px 32px', borderRadius: '8px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
    plansGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px', alignItems: 'start' },
    planCard: { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '36px 28px', position: 'relative' },
    planCardHL: { background: 'linear-gradient(145deg,#0284c7,#0ea5e9)', border: 'none', boxShadow: '0 20px 50px rgba(14,165,233,0.35)', transform: 'scale(1.03)' },
    planBadge: { position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#f59e0b', color: '#fff', padding: '4px 16px', borderRadius: '100px', fontSize: '12px', fontWeight: '700', whiteSpace: 'nowrap' },
    planName: { fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' },
    planPriceRow: { display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '24px' },
    planCurrency: { fontSize: '16px', fontWeight: '600', color: '#64748b' },
    planPrice: { fontSize: '48px', fontWeight: '800', color: '#0f172a', letterSpacing: '-2px', lineHeight: 1 },
    planPeriod: { fontSize: '14px', color: '#94a3b8' },
    planDivider: { height: '1px', backgroundColor: 'rgba(0,0,0,0.08)', marginBottom: '24px' },
    planFeatures: { listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: '10px' },
    planFeature: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#475569' },
    planCheck: { color: '#0ea5e9', fontWeight: '700', fontSize: '15px' },
    planBtn: { width: '100%', padding: '13px', backgroundColor: 'transparent', color: '#0ea5e9', border: '2px solid #0ea5e9', borderRadius: '10px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
    planBtnHL: { width: '100%', padding: '13px', backgroundColor: '#ffffff', color: '#0284c7', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' },
    testimonialsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px' },
    testimonialCard: { backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' },
    stars: { color: '#f59e0b', fontSize: '18px', marginBottom: '14px', letterSpacing: '2px' },
    testimonialText: { fontSize: '14px', color: '#475569', lineHeight: '1.7', marginBottom: '20px', fontStyle: 'italic' },
    testimonialAuthor: { display: 'flex', alignItems: 'center', gap: '12px' },
    avatar: { width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#0ea5e9', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '700', flexShrink: 0 },
    testimonialName: { fontSize: '14px', fontWeight: '700', color: '#0f172a' },
    testimonialRole: { fontSize: '12px', color: '#94a3b8', marginTop: '2px' },
    howSection: { padding: '90px 0', background: 'linear-gradient(135deg,#0f172a 0%,#1e293b 100%)' },
    stepsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '32px', position: 'relative' },
    stepCard: { textAlign: 'center', padding: '36px 24px', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.08)', position: 'relative' },
    stepNumber: { fontSize: '48px', fontWeight: '900', color: 'rgba(14,165,233,0.2)', letterSpacing: '-2px', marginBottom: '16px', lineHeight: 1 },
    stepIconCircle: { width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', margin: '0 auto 20px' },
    stepTitle: { fontSize: '18px', fontWeight: '700', color: '#ffffff', marginBottom: '10px' },
    stepDesc: { fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: '1.6' },
    stepConnector: { position: 'absolute', top: '50%', right: '-24px', color: 'rgba(14,165,233,0.4)', fontSize: '24px', zIndex: 2 },
    faqList: { display: 'flex', flexDirection: 'column', gap: '12px' },
    faqItem: { border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' },
    faqQuestion: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 24px', backgroundColor: 'transparent', border: 'none', fontSize: '15px', fontWeight: '600', color: '#0f172a', cursor: 'pointer', textAlign: 'left', gap: '16px' },
    faqIcon: { fontSize: '20px', color: '#0ea5e9', fontWeight: '400', flexShrink: 0 },
    faqAnswer: { padding: '16px 24px 20px', fontSize: '14px', color: '#64748b', lineHeight: '1.7', borderTop: '1px solid #f0f4f8' },
    ctaSection: { padding: '80px 32px', backgroundColor: '#f8fafc' },
    ctaInner: { maxWidth: '700px', margin: '0 auto', background: 'linear-gradient(135deg,#0284c7 0%,#0ea5e9 100%)', borderRadius: '24px', padding: '60px', textAlign: 'center', boxShadow: '0 20px 60px rgba(14,165,233,0.3)' },
    ctaTitle: { fontSize: '36px', fontWeight: '800', color: '#fff', letterSpacing: '-1px', marginBottom: '12px' },
    ctaSubtitle: { fontSize: '16px', color: 'rgba(255,255,255,0.8)', marginBottom: '32px', lineHeight: '1.6' },
    ctaBtns: { display: 'flex', gap: '12px', justifyContent: 'center' },
    ctaBtnPrimary: { backgroundColor: '#ffffff', color: '#0284c7', border: 'none', padding: '13px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
    ctaBtnSecondary: { backgroundColor: 'transparent', color: '#ffffff', border: '2px solid rgba(255,255,255,0.5)', padding: '13px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
    footer: { backgroundColor: '#0f172a', padding: '60px 0 0' },
    footerInner: { maxWidth: '1200px', margin: '0 auto', padding: '0 32px' },
    footerTop: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', paddingBottom: '48px', borderBottom: '1px solid rgba(255,255,255,0.08)' },
    footerBrandDesc: { fontSize: '14px', color: 'rgba(255,255,255,0.4)', lineHeight: '1.7', marginTop: '16px', maxWidth: '280px' },
    footerCol: { display: 'flex', flexDirection: 'column', gap: '12px' },
    footerColTitle: { fontSize: '13px', fontWeight: '700', color: '#ffffff', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' },
    footerColLink: { fontSize: '14px', color: 'rgba(255,255,255,0.45)', textDecoration: 'none', cursor: 'pointer' },
    footerBottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0' },
    footerCopy: { fontSize: '13px', color: 'rgba(255,255,255,0.25)' },
    footerBottomLinks: { display: 'flex', gap: '24px' },
    footerBottomLink: { fontSize: '13px', color: 'rgba(255,255,255,0.25)', textDecoration: 'none', cursor: 'pointer' },
    userMenu: { position: 'relative' },
userMenuBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'transparent',
    border: '1.5px solid #e0e0e0',
    padding: '7px 14px',
    borderRadius: '100px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#1a1a2e',
},
userAvatar: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    backgroundColor: '#0ea5e9',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: '700',
    flexShrink: 0,
},
userMenuName: { fontWeight: '600', fontSize: '14px' },
userMenuArrow: { fontSize: '10px', color: '#94a3b8' },
dropdown: {
    position: 'absolute',
    top: 'calc(100% + 10px)',
    right: 0,
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
    minWidth: '220px',
    zIndex: 200,
    overflow: 'hidden',
},
dropdownHeader: {
    padding: '16px 16px 12px',
    backgroundColor: '#f8fafc',
},
dropdownName: { fontSize: '14px', fontWeight: '700', color: '#0f172a' },
dropdownRole: {
    fontSize: '12px',
    color: '#0ea5e9',
    fontWeight: '600',
    textTransform: 'capitalize',
    marginTop: '2px',
},
dropdownDivider: { height: '1px', backgroundColor: '#f1f5f9' },
dropdownItem: {
    width: '100%',
    display: 'block',
    padding: '11px 16px',
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '14px',
    color: '#475569',
    cursor: 'pointer',
    textAlign: 'left',
    fontFamily: 'inherit',
},
dropdownItemRed: {
    width: '100%',
    display: 'block',
    padding: '11px 16px',
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '14px',
    color: '#e53e3e',
    cursor: 'pointer',
    textAlign: 'left',
    fontFamily: 'inherit',
},
};

export default LandingPage;