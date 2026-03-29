import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { FaApple } from "react-icons/fa";
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        role: 'client',
        motDePasse: '',
        confirmMotDePasse: '',
        telephone: '',
        adresse: '',
        specialite: '',
        acceptTerms: false,
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
        // Clear field error on change
        if (errors[e.target.name]) {
            setErrors(prev => ({ ...prev, [e.target.name]: '' }));
        }
    };

    const handleRoleSelect = (role) => {
        setFormData({ ...formData, role });
    };

    const validate = () => {
        const newErrors = {};

        // Name
        if (!formData.nom.trim()) {
            newErrors.nom = 'Full name is required';
        } else if (formData.nom.trim().length < 3) {
            newErrors.nom = 'Name must be at least 3 characters';
        }

        // Email
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        // Phone (client only, optional but validate format if filled)
        if (formData.role === 'client' && formData.telephone && !/^[0-9]{10}$/.test(formData.telephone)) {
            newErrors.telephone = 'Phone must be 10 digits (e.g. 06XXXXXXXX)';
        }

        // Specialite (fournisseur only)
        if (formData.role === 'fournisseur' && !formData.specialite.trim()) {
            newErrors.specialite = 'Speciality is required for providers';
        }

        // Password
        if (!formData.motDePasse) {
            newErrors.motDePasse = 'Password is required';
        } else if (formData.motDePasse.length < 6) {
            newErrors.motDePasse = 'Password must be at least 6 characters';
        }

        // Confirm password
        if (!formData.confirmMotDePasse) {
            newErrors.confirmMotDePasse = 'Please confirm your password';
        } else if (formData.motDePasse !== formData.confirmMotDePasse) {
            newErrors.confirmMotDePasse = 'Passwords do not match';
        }

        // Terms
        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'You must accept the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!validate()) return;
        setLoading(true);
        try {
            await api.post('/auth/register', {
                nom:        formData.nom,
                email:      formData.email,
                motDePasse: formData.motDePasse,
                role:       formData.role,
                telephone:  formData.telephone,
                adresse:    formData.adresse,
                specialite: formData.specialite
            });

            const loginResponse = await api.post('/auth/login', {
                email:      formData.email,
                motDePasse: formData.motDePasse
            });

            login(loginResponse.data.user, loginResponse.data.token);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur lors de la création du compte');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = (fieldName) => ({
        ...s.inputWrapper,
        border: errors[fieldName] ? '1.5px solid #e53e3e' : '1.5px solid #e2e8f0',
    });

    return (
        <div style={s.page}>
            <div style={s.card}>
                {/* Header */}
                <div style={s.header}>
                    <h1 style={s.title}>Créer un compte</h1>
                    <p style={s.subtitle}>Rejoignez la communauté TechServ dès aujourd'hui.</p>
                </div>

                {error   && <div style={s.error}>⚠ {error}</div>}
                {success && <div style={s.success}>✅ {success}</div>}

                <form onSubmit={handleSubmit} style={s.form}>

                    {/* Nom complet */}
                    <div style={s.field}>
                        <label style={s.label}>Nom complet</label>
                        <div style={inputStyle('nom')}>
                            <span style={s.inputIcon}>👤</span>
                            <input
                                type="text"
                                name="nom"
                                value={formData.nom}
                                onChange={handleChange}
                                style={s.input}
                                placeholder="name"
                            />
                        </div>
                        {errors.nom && <p style={s.fieldError}>⚠ {errors.nom}</p>}
                    </div>

                    {/* Email */}
                    <div style={s.field}>
                        <label style={s.label}>Adresse email</label>
                        <div style={inputStyle('email')}>
                            <span style={s.inputIcon}>✉</span>
                            <input
                                type="text"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                style={s.input}
                                placeholder="email"
                            />
                        </div>
                        {errors.email && <p style={s.fieldError}>⚠ {errors.email}</p>}
                    </div>

                    {/* Role selector */}
                    <div style={s.field}>
                        <label style={s.label}>Je souhaite être un</label>
                        <div style={s.roleGrid}>
                            <button
                                type="button"
                                style={formData.role === 'client' ? { ...s.roleBtn, ...s.roleBtnActive } : s.roleBtn}
                                onClick={() => handleRoleSelect('client')}
                            >
                                <span style={s.roleIcon}>👤</span>
                                <span style={s.roleLabel}>Client</span>
                            </button>
                            <button
                                type="button"
                                style={formData.role === 'fournisseur' ? { ...s.roleBtn, ...s.roleBtnActive } : s.roleBtn}
                                onClick={() => handleRoleSelect('fournisseur')}
                            >
                                <span style={s.roleIcon}>🔧</span>
                                <span style={s.roleLabel}>Prestataire</span>
                            </button>
                        </div>
                    </div>

                    {/* Client extra fields */}
                    {formData.role === 'client' && (
                        <>
                            <div style={s.field}>
                                <label style={s.label}>Téléphone</label>
                                <div style={inputStyle('telephone')}>
                                    <span style={s.inputIcon}>📞</span>
                                    <input
                                        type="tel"
                                        name="telephone"
                                        value={formData.telephone}
                                        onChange={handleChange}
                                        style={s.input}
                                        placeholder="06XXXXXXXX"
                                    />
                                </div>
                                {errors.telephone && <p style={s.fieldError}>⚠ {errors.telephone}</p>}
                            </div>
                            <div style={s.field}>
                                <label style={s.label}>Adresse</label>
                                <div style={inputStyle('adresse')}>
                                    <span style={s.inputIcon}>📍</span>
                                    <input
                                        type="text"
                                        name="adresse"
                                        value={formData.adresse}
                                        onChange={handleChange}
                                        style={s.input}
                                        placeholder="Casablanca, Maroc"
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Fournisseur extra fields */}
                    {formData.role === 'fournisseur' && (
                        <div style={s.field}>
                            <label style={s.label}>Spécialité</label>
                            <div style={inputStyle('specialite')}>
                                <span style={s.inputIcon}>🛠️</span>
                                <input
                                    type="text"
                                    name="specialite"
                                    value={formData.specialite}
                                    onChange={handleChange}
                                    style={s.input}
                                    placeholder="Ex: Support IT, Développement Web..."
                                />
                            </div>
                            {errors.specialite && <p style={s.fieldError}>⚠ {errors.specialite}</p>}
                        </div>
                    )}

                    {/* Password row */}
                    <div style={s.passwordRow}>
                        <div style={s.field}>
                            <label style={s.label}>Mot de passe</label>
                            <div style={inputStyle('motDePasse')}>
                                <span style={s.inputIcon}>🔒</span>
                                <input
                                    type="password"
                                    name="motDePasse"
                                    value={formData.motDePasse}
                                    onChange={handleChange}
                                    style={s.input}
                                    placeholder="••••••••"
                                />
                            </div>
                            {errors.motDePasse && <p style={s.fieldError}>⚠ {errors.motDePasse}</p>}
                        </div>
                        <div style={s.field}>
                            <label style={s.label}>Confirmation</label>
                            <div style={inputStyle('confirmMotDePasse')}>
                                <span style={s.inputIcon}>🔒</span>
                                <input
                                    type="password"
                                    name="confirmMotDePasse"
                                    value={formData.confirmMotDePasse}
                                    onChange={handleChange}
                                    style={s.input}
                                    placeholder="••••••••"
                                />
                            </div>
                            {errors.confirmMotDePasse && <p style={s.fieldError}>⚠ {errors.confirmMotDePasse}</p>}
                        </div>
                    </div>

                    {/* Password strength indicator */}
                    {formData.motDePasse && (
                        <div style={{ marginTop: '-8px' }}>
                            <div style={{ display: 'flex', gap: '4px', marginBottom: '4px' }}>
                                {[1,2,3,4].map(i => (
                                    <div key={i} style={{
                                        flex: 1, height: '4px', borderRadius: '2px',
                                        backgroundColor:
                                            formData.motDePasse.length >= i * 3
                                                ? i <= 1 ? '#e53e3e'
                                                : i <= 2 ? '#f59e0b'
                                                : i <= 3 ? '#0ea5e9'
                                                : '#16a34a'
                                                : '#e2e8f0'
                                    }} />
                                ))}
                            </div>
                            <p style={{ fontSize: '11px', color: '#94a3b8' }}>
                                {formData.motDePasse.length < 3 ? 'Too weak' :
                                 formData.motDePasse.length < 6 ? 'Weak' :
                                 formData.motDePasse.length < 9 ? 'Good' : 'Strong'}
                            </p>
                        </div>
                    )}

                    {/* Terms */}
                    <div style={s.termsRow}>
                        <input
                            type="checkbox"
                            name="acceptTerms"
                            checked={formData.acceptTerms}
                            onChange={handleChange}
                            style={{ ...s.checkbox, accentColor: errors.acceptTerms ? '#e53e3e' : '#0f172a' }}
                            id="terms"
                        />
                        <label htmlFor="terms" style={s.termsLabel}>
                            J'accepte les{' '}
                            <span style={s.termsLink}>Conditions d'utilisation</span>
                            {' '}et la{' '}
                            <span style={s.termsLink}>Politique de confidentialité</span>
                        </label>
                    </div>
                    {errors.acceptTerms && <p style={s.fieldError}>⚠ {errors.acceptTerms}</p>}

                    {/* Submit */}
                    <button
                        type="submit"
                        style={loading ? { ...s.submitBtn, ...s.submitBtnDisabled } : s.submitBtn}
                        disabled={loading}
                    >
                        {loading ? 'Création...' : 'Créer mon compte →'}
                    </button>
                </form>

                {/* Divider */}
                <div style={s.divider}>
                    <div style={s.dividerLine} />
                    <span style={s.dividerText}>OU S'INSCRIRE AVEC</span>
                    <div style={s.dividerLine} />
                </div>

                {/* Social buttons */}
                <div style={s.socialRow}>
                    <button style={s.socialBtn}>
                        <span style={s.socialIcon}>G</span>
                        Google
                    </button>
                    <button style={s.socialBtn}>
                        <span style={s.socialIcon}><FaApple /></span>
                        Apple
                    </button>
                </div>

                {/* Login link */}
                <p style={s.loginText}>
                    Déjà un compte ?{' '}
                    <Link to="/login" style={s.loginLink}>Se connecter</Link>
                </p>

                <p style={s.footer}>© 2026 ServiceHub. Tous droits réservés.</p>
            </div>
        </div>
    );
};

const s = {
    page: {
        minHeight: '100vh',
        backgroundColor: '#f0f2f5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '440px',
        boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
    },
    header: { marginBottom: '28px' },
    title: {
        fontSize: '26px',
        fontWeight: '800',
        color: '#0f172a',
        letterSpacing: '-0.5px',
        marginBottom: '6px',
    },
    subtitle: { fontSize: '14px', color: '#94a3b8' },
    error: {
        backgroundColor: '#fff5f5',
        color: '#e53e3e',
        border: '1px solid #fed7d7',
        padding: '12px 14px',
        borderRadius: '10px',
        fontSize: '13px',
        marginBottom: '16px',
    },
    success: {
        backgroundColor: '#f0fff4',
        color: '#38a169',
        border: '1px solid #c6f6d5',
        padding: '12px 14px',
        borderRadius: '10px',
        fontSize: '13px',
        marginBottom: '16px',
    },
    fieldError: {
        color: '#e53e3e',
        fontSize: '12px',
        marginTop: '4px',
        marginBottom: '0',
    },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    label: { fontSize: '13px', fontWeight: '600', color: '#374151' },
    inputWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        backgroundColor: '#f8fafc',
        border: '1.5px solid #e2e8f0',
        borderRadius: '10px',
        padding: '0 14px',
        transition: 'border-color 0.2s',
    },
    inputIcon: { fontSize: '15px', flexShrink: 0 },
    input: {
        flex: 1,
        border: 'none',
        outline: 'none',
        backgroundColor: 'transparent',
        fontSize: '14px',
        color: '#0f172a',
        padding: '12px 0',
    },
    roleGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' },
    roleBtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '12px 16px',
        backgroundColor: '#f8fafc',
        border: '1.5px solid #e2e8f0',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '600',
        color: '#475569',
        cursor: 'pointer',
    },
    roleBtnActive: {
        backgroundColor: '#0f172a',
        border: '1.5px solid #0f172a',
        color: '#ffffff',
    },
    roleIcon: { fontSize: '16px' },
    roleLabel: { fontSize: '14px' },
    passwordRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
    termsRow: { display: 'flex', alignItems: 'flex-start', gap: '10px' },
    checkbox: { width: '16px', height: '16px', marginTop: '2px', cursor: 'pointer', flexShrink: 0 },
    termsLabel: { fontSize: '13px', color: '#64748b', lineHeight: '1.5', cursor: 'pointer' },
    termsLink: { color: '#0ea5e9', fontWeight: '600', cursor: 'pointer' },
    submitBtn: {
        backgroundColor: '#0f172a',
        color: '#ffffff',
        border: 'none',
        padding: '14px',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer',
        letterSpacing: '0.2px',
    },
    submitBtnDisabled: { backgroundColor: '#94a3b8', cursor: 'not-allowed' },
    divider: { display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' },
    dividerLine: { flex: 1, height: '1px', backgroundColor: '#e2e8f0' },
    dividerText: { fontSize: '11px', fontWeight: '700', color: '#94a3b8', letterSpacing: '1px', whiteSpace: 'nowrap' },
    socialRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' },
    socialBtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '11px',
        backgroundColor: '#ffffff',
        border: '1.5px solid #e2e8f0',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '600',
        color: '#374151',
        cursor: 'pointer',
    },
    socialIcon: { fontSize: '16px' },
    loginText: { textAlign: 'center', fontSize: '13px', color: '#64748b', marginBottom: '16px' },
    loginLink: { color: '#0ea5e9', fontWeight: '700', textDecoration: 'none' },
    footer: { textAlign: 'center', fontSize: '12px', color: '#cbd5e1' },
};

export default Register;