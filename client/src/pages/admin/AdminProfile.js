import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout, { st } from './AdminLayout';
import { useAuth } from '../../context/AuthContext';

const s = {
    section: { backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '24px', marginBottom: '20px' },
    sectionTitle: { fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' },
    sectionSubtitle: { fontSize: '13px', color: '#94a3b8', marginBottom: '20px' },
    settingRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #f8fafc' },
    settingRowLast: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0' },
    settingLabel: { fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '2px' },
    settingDesc: { fontSize: '12px', color: '#94a3b8' },
    saveBtn: { backgroundColor: '#3b82f6', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    dangerBtn: { backgroundColor: '#fff1f2', color: '#e11d48', border: '1px solid #fecdd3', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    successMsg: { backgroundColor: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0', padding: '12px 16px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
    toggle: (active) => ({ width: '44px', height: '24px', borderRadius: '100px', backgroundColor: active ? '#3b82f6' : '#e2e8f0', cursor: 'pointer', border: 'none', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }),
    toggleDot: (active) => ({ position: 'absolute', top: '3px', left: active ? '23px' : '3px', width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }),
};

const Toggle = ({ active, onChange }) => (
    <button style={s.toggle(active)} onClick={() => onChange(!active)}>
        <div style={s.toggleDot(active)} />
    </button>
);

const AdminSettings = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [success, setSuccess] = useState('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [notifications, setNotifications] = useState({ newUsers: true, newRequests: true, payments: true, systemAlerts: true });
    const [language, setLanguage] = useState('fr');
    const [theme, setTheme] = useState('light');

    const handleSave = () => {
        setSuccess('Settings saved successfully ✅');
        setTimeout(() => setSuccess(''), 3000);
    };

    return (
        <AdminLayout title="Settings">
            <div style={{ maxWidth: '700px' }}>
                {success && <div style={s.successMsg}>{success}</div>}

                {/* Notifications */}
                <div style={s.section}>
                    <div style={s.sectionTitle}>🔔 Notification Preferences</div>
                    <div style={s.sectionSubtitle}>Manage your admin notification settings</div>
                    {[
                        { key: 'newUsers', label: 'New User Registrations', desc: 'Get notified when new users register on the platform' },
                        { key: 'newRequests', label: 'New Service Requests', desc: 'Get notified about all new service requests' },
                        { key: 'payments', label: 'Payment Alerts', desc: 'Get notified when payments are processed' },
                        { key: 'systemAlerts', label: 'System Alerts', desc: 'Critical system notifications and errors' },
                    ].map((item, i, arr) => (
                        <div key={item.key} style={i === arr.length - 1 ? s.settingRowLast : s.settingRow}>
                            <div>
                                <div style={s.settingLabel}>{item.label}</div>
                                <div style={s.settingDesc}>{item.desc}</div>
                            </div>
                            <Toggle active={notifications[item.key]} onChange={val => setNotifications({ ...notifications, [item.key]: val })} />
                        </div>
                    ))}
                </div>

                {/* Language */}
                <div style={s.section}>
                    <div style={s.sectionTitle}>🌍 Language Preference</div>
                    <div style={s.sectionSubtitle}>Choose your preferred language for the admin panel</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px' }}>
                        {[
                            { value: 'fr', label: '🇫🇷 Français' },
                            { value: 'en', label: '🇬🇧 English' },
                            { value: 'ar', label: '🇲🇦 العربية' },
                        ].map(lang => (
                            <div key={lang.value} onClick={() => setLanguage(lang.value)} style={{ padding: '14px', borderRadius: '10px', border: language === lang.value ? '2px solid #3b82f6' : '1px solid #e2e8f0', backgroundColor: language === lang.value ? '#eff6ff' : '#fff', cursor: 'pointer', textAlign: 'center', fontSize: '14px', fontWeight: language === lang.value ? '700' : '500', color: language === lang.value ? '#2563eb' : '#475569' }}>
                                {lang.label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Theme */}
                <div style={s.section}>
                    <div style={s.sectionTitle}>🎨 Theme</div>
                    <div style={s.sectionSubtitle}>Choose your preferred admin panel theme</div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        {[
                            { value: 'light', icon: '☀️', name: 'Light', desc: 'Clean white background' },
                            { value: 'dark', icon: '🌙', name: 'Dark', desc: 'Dark mode for low light' },
                            { value: 'system', icon: '💻', name: 'System', desc: 'Follow system setting' },
                        ].map(t => (
                            <div key={t.value} onClick={() => setTheme(t.value)} style={{ flex: 1, padding: '16px', borderRadius: '10px', border: theme === t.value ? '2px solid #3b82f6' : '1px solid #e2e8f0', backgroundColor: theme === t.value ? '#eff6ff' : '#fff', cursor: 'pointer', textAlign: 'center' }}>
                                <div style={{ fontSize: '24px', marginBottom: '8px' }}>{t.icon}</div>
                                <div style={{ fontSize: '13px', fontWeight: '700', color: theme === t.value ? '#2563eb' : '#0f172a', marginBottom: '4px' }}>{t.name}</div>
                                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{t.desc}</div>
                                {theme === t.value && <div style={{ marginTop: '8px', fontSize: '11px', color: '#2563eb', fontWeight: '700' }}>✓ Active</div>}
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                    <button style={s.saveBtn} onClick={handleSave}>Save Settings</button>
                </div>

                {/* Danger Zone */}
                <div style={{ ...s.section, border: '1px solid #fecdd3' }}>
                    <div style={{ ...s.sectionTitle, color: '#e11d48' }}>⚠️ Danger Zone</div>
                    <div style={s.sectionSubtitle}>These actions are permanent and cannot be undone</div>
                    <div style={s.settingRowLast}>
                        <div>
                            <div style={s.settingLabel}>Delete Admin Account</div>
                            <div style={s.settingDesc}>Permanently delete this admin account from the platform</div>
                        </div>
                        <button style={s.dangerBtn} onClick={() => setShowDeleteConfirm(true)}>Delete Account</button>
                    </div>
                    {showDeleteConfirm && (
                        <div style={{ backgroundColor: '#fff1f2', border: '1px solid #fecdd3', borderRadius: '10px', padding: '20px', marginTop: '16px' }}>
                            <div style={{ fontSize: '15px', fontWeight: '700', color: '#e11d48', marginBottom: '8px' }}>Are you absolutely sure?</div>
                            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>This will permanently delete the admin account. Make sure another admin exists before proceeding.</p>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button style={{ backgroundColor: '#e11d48', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: '600' }} onClick={() => { logout(); navigate('/'); }}>Yes, Delete</button>
                                <button style={{ backgroundColor: '#fff', color: '#475569', border: '1px solid #e2e8f0', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit' }} onClick={() => setShowDeleteConfirm(false)}>Cancel</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminSettings;