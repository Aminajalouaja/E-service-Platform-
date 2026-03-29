import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { FaApple } from "react-icons/fa";

const Login = () => {
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const { login } = useAuth();
    const navigate = useNavigate();
    
    const validate = () => {
        const newErrors = {};
        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        if (!motDePasse.trim()) {
            newErrors.motDePasse = 'Password is required';
        } else if (motDePasse.length < 4) {
            newErrors.motDePasse = 'Password must be at least 4 characters';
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
            const response = await api.post('/auth/login', { email, motDePasse });
            login(response.data.user, response.data.token);
            const role = response.data.user.role;
            if (role === 'client') navigate('/');
            else if (role === 'fournisseur') navigate('/fournisseur/dashboard');
            else if (role === 'admin') navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur de connexion');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={s.page}>
            <div style={s.card}>

                {/* Logo */}
                <div style={s.logoWrapper}>
                    <div style={s.logoIcon}>✳</div>
                    <span style={s.logoText}>ServiceHub</span>
                </div>

                {/* Title */}
                <h1 style={s.title}>Se connecter</h1>
                <p style={s.subtitle}>Heureux de vous revoir sur TechServ</p>

                {/* Global error */}
                {error && <div style={s.error}>⚠ {error}</div>}

                {/* Form */}
                <form onSubmit={handleSubmit} style={s.form}>

                    {/* Email */}
                    <div style={s.field}>
                        <label style={s.label}>Email</label>
                        <div style={{
                            ...s.inputWrapper,
                            borderColor: errors.email ? '#e53e3e' : '#e2e8f0',
                        }}>
                            <span style={s.inputIcon}>✉</span>
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setErrors(prev => ({ ...prev, email: '' }));
                                }}
                                style={{
                                    ...s.input,
                                    border: errors.email ? '1px solid #e53e3e' : '1px solid #e2e8f0',
                                }}
                                placeholder="nom@exemple.com"
                            />
                        </div>
                        {errors.email && (
                            <p style={s.fieldError}>⚠ {errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div style={s.field}>
                        <div style={s.passwordLabelRow}>
                            <label style={s.label}>Mot de passe</label>
                            <span style={s.forgotLink}>Oublié ?</span>
                        </div>
                        <div style={s.inputWrapper}>
                            <span style={s.inputIcon}>🔐</span>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={motDePasse}
                                onChange={(e) => {
                                    setMotDePasse(e.target.value);
                                    setErrors(prev => ({ ...prev, motDePasse: '' }));
                                }}
                                style={{
                                    ...s.input,
                                    paddingRight: '44px',
                                    border: errors.motDePasse ? '1px solid #e53e3e' : '1px solid #e2e8f0',
                                }}
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                style={s.eyeBtn}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '👁' : '👁'}
                            </button>
                        </div>
                        {errors.motDePasse && (
                            <p style={s.fieldError}>⚠ {errors.motDePasse}</p>
                        )}
                    </div>

                    {/* Remember me */}
                    <div style={s.rememberRow}>
                        <div style={s.checkboxWrapper}>
                            <input
                                type="checkbox"
                                id="remember"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                style={s.checkbox}
                            />
                            <label htmlFor="remember" style={s.rememberLabel}>
                                Se souvenir de moi
                            </label>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        style={loading ? { ...s.submitBtn, opacity: 0.7 } : s.submitBtn}
                        disabled={loading}
                    >
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>

                {/* Divider */}
                <div style={s.divider}>
                    <div style={s.dividerLine} />
                    <span style={s.dividerText}>OU CONTINUER AVEC</span>
                    <div style={s.dividerLine} />
                </div>

                {/* Social buttons */}
                <div style={s.socialRow}>
                    <button style={s.socialBtn}>
                        <span style={s.socialIcon}>G</span>
                        Google
                    </button>
                    <button style={s.socialBtn}>
                        <span style={s.socialIconApple}><FaApple /></span>
                        Apple
                    </button>
                </div>

                {/* Register link */}
                <p style={s.registerText}>
                    Vous n'avez pas de compte ?{' '}
                    <Link to="/register" style={s.registerLink}>
                        S'inscrire gratuitement
                    </Link>
                </p>
            </div>

            {/* Footer */}
            <p style={s.footer}>© 2026 ServiceHub Inc. Tous droits réservés.</p>
        </div>
    );
};

const s = {
    page: {
        minHeight: '100vh',
        backgroundColor: '#f0f0f0',
        backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(200,200,200,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(180,180,180,0.2) 0%, transparent 50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif",
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        padding: '40px 36px',
        width: '100%',
        maxWidth: '420px',
        boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
    },
    logoWrapper: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginBottom: '28px',
    },
    logoIcon: {
        width: '36px',
        height: '36px',
        backgroundColor: '#1a1a2e',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: '18px',
    },
    logoText: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1a1a2e',
        letterSpacing: '-0.5px',
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: '6px',
        letterSpacing: '-0.5px',
    },
    subtitle: {
        fontSize: '14px',
        color: '#64748b',
        marginBottom: '28px',
    },
    error: {
        backgroundColor: '#fff5f5',
        color: '#e53e3e',
        border: '1px solid #fed7d7',
        padding: '10px 14px',
        borderRadius: '8px',
        fontSize: '13px',
        marginBottom: '16px',
    },
    fieldError: {
        color: '#e53e3e',
        fontSize: '12px',
        marginTop: '6px',
        marginBottom: '0',
    },
    form: {},
    field: { marginBottom: '16px' },
    label: {
        display: 'block',
        fontSize: '13px',
        fontWeight: '600',
        color: '#374151',
        marginBottom: '6px',
    },
    passwordLabelRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '6px',
    },
    forgotLink: {
        fontSize: '13px',
        color: '#64748b',
        cursor: 'pointer',
        fontWeight: '500',
    },
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        left: '12px',
        fontSize: '14px',
        color: '#94a3b8',
        pointerEvents: 'none',
        zIndex: 1,
    },
    input: {
        width: '100%',
        padding: '11px 12px 11px 36px',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        fontSize: '14px',
        color: '#0f172a',
        outline: 'none',
        boxSizing: 'border-box',
        backgroundColor: '#fff',
        transition: 'border 0.2s',
    },
    eyeBtn: {
        position: 'absolute',
        right: '10px',
        backgroundColor: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '14px',
        color: '#94a3b8',
        padding: '4px',
    },
    rememberRow: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '20px',
    },
    checkboxWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    checkbox: {
        width: '16px',
        height: '16px',
        accentColor: '#1a1a2e',
        cursor: 'pointer',
    },
    rememberLabel: {
        fontSize: '13px',
        color: '#475569',
        cursor: 'pointer',
    },
    submitBtn: {
        width: '100%',
        padding: '13px',
        backgroundColor: '#1a1a2e',
        color: '#ffffff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'opacity 0.2s',
        letterSpacing: '0.2px',
    },
    divider: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        margin: '24px 0',
    },
    dividerLine: {
        flex: 1,
        height: '1px',
        backgroundColor: '#e2e8f0',
    },
    dividerText: {
        fontSize: '11px',
        color: '#94a3b8',
        fontWeight: '600',
        letterSpacing: '0.8px',
        whiteSpace: 'nowrap',
    },
    socialRow: {
        display: 'flex',
        gap: '12px',
        marginBottom: '24px',
    },
    socialBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '10px',
        backgroundColor: '#fff',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#374151',
        cursor: 'pointer',
    },
    socialIcon: {
        fontSize: '14px',
        fontWeight: '700',
        color: '#4285f4',
    },
    socialIconApple: {
        fontSize: '14px',
    },
    registerText: {
        textAlign: 'center',
        fontSize: '13px',
        color: '#64748b',
    },
    registerLink: {
        color: '#0f172a',
        fontWeight: '700',
        textDecoration: 'none',
    },
    footer: {
        marginTop: '24px',
        fontSize: '12px',
        color: '#94a3b8',
    },
};

export default Login;