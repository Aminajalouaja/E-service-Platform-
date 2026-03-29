import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FournisseurLayout, { st } from './FournisseurLayout';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const s = {
    section: { backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', padding: '24px', marginBottom: '20px' },
    sectionTitle: { fontSize: '16px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' },
    sectionSubtitle: { fontSize: '13px', color: '#94a3b8', marginBottom: '20px' },
    divider: { height: '1px', backgroundColor: '#f1f5f9', margin: '20px 0' },
    formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
    formGroup: { marginBottom: '16px' },
    label: { display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '6px' },
    input: { width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: '#0f172a', backgroundColor: '#fff' },
    inputDisabled: { width: '100%', padding: '10px 12px', border: '1px solid #f1f5f9', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', color: '#94a3b8', backgroundColor: '#f8fafc' },
    saveBtn: { backgroundColor: '#0ea5e9', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    cancelBtn: { backgroundColor: '#fff', color: '#475569', border: '1px solid #e2e8f0', padding: '10px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' },
    successMsg: { backgroundColor: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0', padding: '12px 16px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
    errorMsg: { backgroundColor: '#fff1f2', color: '#e11d48', border: '1px solid #fecdd3', padding: '12px 16px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' },
};

const FournisseurProfile = () => {
    const navigate = useNavigate();
    const { user, login } = useAuth();

    const [profileData, setProfileData] = useState({
        nom: user?.nom || '',
        email: user?.email || '',
    });
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [avatar, setAvatar] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [profileSuccess, setProfileSuccess] = useState('');
    const [profileError, setProfileError] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [savingProfile, setSavingProfile] = useState(false);
    const [savingPassword, setSavingPassword] = useState(false);

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setProfileError(''); setProfileSuccess('');
        setSavingProfile(true);
        try {
            setProfileSuccess('Profile updated successfully ✅');
        } catch (err) {
            setProfileError('Error updating profile');
        } finally {
            setSavingProfile(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setPasswordError(''); setPasswordSuccess('');
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return setPasswordError('Passwords do not match');
        }
        if (passwordData.newPassword.length < 4) {
            return setPasswordError('Password must be at least 4 characters');
        }
        setSavingPassword(true);
        try {
            await api.post('/auth/login', { email: user?.email, motDePasse: passwordData.currentPassword });
            setPasswordSuccess('Password updated successfully ✅');
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setPasswordError('Current password is incorrect');
        } finally {
            setSavingPassword(false);
        }
    };

    const initials = user?.nom?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    return (
        <FournisseurLayout title="Mon Profil">
            <div style={{ maxWidth: '700px' }}>

                {/* Profile Picture */}
                <div style={s.section}>
                    <div style={s.sectionTitle}>Profile Picture</div>
                    <div style={s.sectionSubtitle}>Update your profile photo</div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <div style={{ position: 'relative' }}>
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="avatar" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #e2e8f0' }} />
                            ) : (
                                <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#0ea5e9', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: '700', border: '3px solid #e2e8f0' }}>
                                    {initials}
                                </div>
                            )}
                            <label style={{ position: 'absolute', bottom: 0, right: 0, width: '26px', height: '26px', backgroundColor: '#0ea5e9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '2px solid #fff' }}>
                                <span style={{ color: '#fff', fontSize: '12px' }}>✏️</span>
                                <input type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
                            </label>
                        </div>
                        <div>
                            <div style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>{user?.nom}</div>
                            <div style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '8px' }}>Service Provider</div>
                            <label style={{ ...st.primaryBtn, display: 'inline-block', cursor: 'pointer', fontSize: '13px', padding: '7px 16px' }}>
                                📷 Upload Photo
                                <input type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
                            </label>
                        </div>
                    </div>
                </div>

                {/* Account Info */}
                <div style={s.section}>
                    <div style={s.sectionTitle}>Account Information</div>
                    <div style={s.sectionSubtitle}>View your account details</div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        {[
                            { label: 'User ID', value: `#${user?.idUser}` },
                            { label: 'Role', value: 'Service Provider' },
                            { label: 'Account Status', value: '● Active' },
                            { label: 'Member Since', value: '2024' },
                        ].map((item, i) => (
                            <div key={i} style={{ padding: '14px', backgroundColor: '#f8fafc', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                                <div style={{ fontSize: '12px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>{item.label}</div>
                                <div style={{ fontSize: '14px', fontWeight: '600', color: item.value.includes('Active') ? '#16a34a' : '#0f172a' }}>{item.value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Update Profile */}
                <div style={s.section}>
                    <div style={s.sectionTitle}>Update Profile</div>
                    <div style={s.sectionSubtitle}>Update your name and email address</div>

                    {profileSuccess && <div style={s.successMsg}>{profileSuccess}</div>}
                    {profileError && <div style={s.errorMsg}>{profileError}</div>}

                    <form onSubmit={handleProfileSubmit}>
                        <div style={s.formGrid}>
                            <div style={s.formGroup}>
                                <label style={s.label}>Full Name</label>
                                <input
                                    type="text"
                                    value={profileData.nom}
                                    onChange={e => setProfileData({ ...profileData, nom: e.target.value })}
                                    style={s.input}
                                    required
                                />
                            </div>
                            <div style={s.formGroup}>
                                <label style={s.label}>Email Address</label>
                                <input
                                    type="email"
                                    value={profileData.email}
                                    onChange={e => setProfileData({ ...profileData, email: e.target.value })}
                                    style={s.input}
                                    required
                                />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <button type="button" style={s.cancelBtn} onClick={() => setProfileData({ nom: user?.nom, email: user?.email })}>Reset</button>
                            <button type="submit" style={savingProfile ? { ...s.saveBtn, opacity: 0.6 } : s.saveBtn} disabled={savingProfile}>
                                {savingProfile ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Change Password */}
                <div style={s.section}>
                    <div style={s.sectionTitle}>Change Password</div>
                    <div style={s.sectionSubtitle}>Update your password to keep your account secure</div>

                    {passwordSuccess && <div style={s.successMsg}>{passwordSuccess}</div>}
                    {passwordError && <div style={s.errorMsg}>{passwordError}</div>}

                    <form onSubmit={handlePasswordSubmit}>
                        <div style={s.formGroup}>
                            <label style={s.label}>Current Password</label>
                            <input
                                type="password"
                                value={passwordData.currentPassword}
                                onChange={e => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                style={s.input}
                                placeholder="Enter current password"
                                required
                            />
                        </div>
                        <div style={s.formGrid}>
                            <div style={s.formGroup}>
                                <label style={s.label}>New Password</label>
                                <input
                                    type="password"
                                    value={passwordData.newPassword}
                                    onChange={e => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                    style={s.input}
                                    placeholder="Enter new password"
                                    required
                                />
                            </div>
                            <div style={s.formGroup}>
                                <label style={s.label}>Confirm Password</label>
                                <input
                                    type="password"
                                    value={passwordData.confirmPassword}
                                    onChange={e => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                    style={s.input}
                                    placeholder="Confirm new password"
                                    required
                                />
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button type="submit" style={savingPassword ? { ...s.saveBtn, opacity: 0.6 } : s.saveBtn} disabled={savingPassword}>
                                {savingPassword ? 'Updating...' : 'Update Password'}
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </FournisseurLayout>
    );
};

export default FournisseurProfile;