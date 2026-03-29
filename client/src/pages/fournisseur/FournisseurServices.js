import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import FournisseurLayout, { st } from './FournisseurLayout';
import api from '../../services/api';

const FournisseurServices = () => {
    const { user } = useAuth();
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editService, setEditService] = useState(null);
    const [formData, setFormData] = useState({ nom: '', description: '', categorie: '', prix: '', disponibilite: true });
    const [errors, setErrors] = useState({});

    useEffect(() => { fetchServices(); }, []);

    const fetchServices = async () => {
        try {
            const res = await api.get('/services');
            setServices(res.data.filter(s => s.fournisseurNom?.trim() === user?.nom?.trim()));
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
        if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.nom.trim()) newErrors.nom = 'Service name is required';
        else if (formData.nom.trim().length < 3) newErrors.nom = 'Name must be at least 3 characters';

        if (!formData.categorie) newErrors.categorie = 'Please select a category';

        if (!formData.prix) newErrors.prix = 'Price is required';
        else if (isNaN(formData.prix) || parseFloat(formData.prix) <= 0) newErrors.prix = 'Price must be a positive number';
        else if (parseFloat(formData.prix) > 100000) newErrors.prix = 'Price seems too high';

        if (!formData.description.trim()) newErrors.description = 'Description is required';
        else if (formData.description.trim().length < 10) newErrors.description = 'Description must be at least 10 characters';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        if (!validate()) return;
        try {
            if (editService) {
                await api.put(`/services/${editService.idService}`, { ...formData, prix: parseFloat(formData.prix) });
                setSuccess('Service updated ✅');
            } else {
                await api.post('/services', { ...formData, prix: parseFloat(formData.prix) });
                setSuccess('Service created ✅');
            }
            setShowForm(false);
            setEditService(null);
            setFormData({ nom: '', description: '', categorie: '', prix: '', disponibilite: true });
            setErrors({});
            fetchServices();
        } catch (err) { setError(err.response?.data?.message || 'Error'); }
    };

    const handleEdit = (service) => {
        setEditService(service);
        setFormData({ nom: service.nom, description: service.description, categorie: service.categorie, prix: service.prix, disponibilite: service.disponibilite === 1 });
        setErrors({});
        setShowForm(true);
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditService(null);
        setFormData({ nom: '', description: '', categorie: '', prix: '', disponibilite: true });
        setErrors({});
    };

    const inputStyle = (field) => ({
        width: '100%', padding: '8px 12px', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box',
        border: errors[field] ? '1px solid #e53e3e' : '1px solid #e2e8f0',
    });

    const categories = ['IT Support', 'Network', 'Security', 'Data', 'Web', 'Mobile', 'Other'];

    return (
        <FournisseurLayout title="Mes Services">

            <div style={st.statsGrid3}>
                {[
                    { label: 'Total Services', value: services.length, color: '#e0f2fe', textColor: '#0284c7', icon: '🛠️' },
                    { label: 'Available', value: services.filter(s => s.disponibilite === 1).length, color: '#f0fdf4', textColor: '#16a34a', icon: '✅' },
                    { label: 'Unavailable', value: services.filter(s => s.disponibilite === 0).length, color: '#fff1f2', textColor: '#e11d48', icon: '❌' },
                ].map((s, i) => (
                    <div key={i} style={st.statCard}>
                        <div style={st.statCardTop}>
                            <div style={{ ...st.statIcon, backgroundColor: s.color, color: s.textColor }}>{s.icon}</div>
                        </div>
                        <div style={st.statValue}>{loading ? '...' : s.value}</div>
                        <div style={st.statLabel}>{s.label}</div>
                    </div>
                ))}
            </div>

            {error && <div style={{ backgroundColor: '#fff1f2', color: '#e11d48', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>⚠ {error}</div>}
            {success && <div style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>{success}</div>}

            {showForm && (
                <div style={{ ...st.card, marginBottom: '16px', padding: '20px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
                        {editService ? '✏️ Edit Service' : '➕ New Service'}
                    </h3>
                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '12px' }}>

                            {/* Name */}
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Service Name *</label>
                                <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Ex: IT Technical Support" style={inputStyle('nom')} />
                                {errors.nom && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.nom}</p>}
                            </div>

                            {/* Category */}
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Category *</label>
                                <select name="categorie" value={formData.categorie} onChange={handleChange} style={inputStyle('categorie')}>
                                    <option value="">Select category</option>
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                {errors.categorie && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.categorie}</p>}
                            </div>

                            {/* Price */}
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Price (MAD) *</label>
                                <input type="number" name="prix" value={formData.prix} onChange={handleChange} placeholder="150" style={inputStyle('prix')} min="1" />
                                {errors.prix && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.prix}</p>}
                            </div>
                        </div>

                        {/* Description */}
                        <div style={{ marginBottom: '12px' }}>
                            <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Description *</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={2}
                                placeholder="Describe your service..."
                                style={{ ...inputStyle('description'), resize: 'vertical', fontFamily: 'inherit' }}
                            />
                            {errors.description && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.description}</p>}
                            <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>{formData.description.length} characters</p>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#475569', cursor: 'pointer' }}>
                                <input type="checkbox" name="disponibilite" checked={formData.disponibilite} onChange={handleChange} />
                                Service Available
                            </label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button type="button" style={st.filterBtn} onClick={handleCancel}>Cancel</button>
                                <button type="submit" style={st.primaryBtn}>{editService ? 'Update Service' : 'Create Service'}</button>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>My Services</h3>
                    <button style={st.primaryBtn} onClick={() => { setShowForm(!showForm); setEditService(null); setErrors({}); }}>
                        {showForm ? '✕ Cancel' : '+ New Service'}
                    </button>
                </div>

                {services.length === 0 && !loading ? (
                    <div style={st.tdEmpty}>
                        <div style={{ fontSize: '32px', marginBottom: '12px' }}>🛠️</div>
                        <div style={{ fontWeight: '600', color: '#0f172a', marginBottom: '4px' }}>No services yet</div>
                        <div style={{ fontSize: '13px', marginBottom: '16px' }}>Create your first service to start receiving requests</div>
                        <button style={st.primaryBtn} onClick={() => setShowForm(true)}>+ Create First Service</button>
                    </div>
                ) : (
                    <table style={st.table}>
                        <thead>
                            <tr style={st.thead}>
                                <th style={st.th}>SERVICE</th>
                                <th style={st.th}>CATEGORY</th>
                                <th style={st.th}>PRICE</th>
                                <th style={st.th}>STATUS</th>
                                <th style={st.th}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" style={st.tdEmpty}>Loading...</td></tr>
                            ) : (
                                services.map((service, i) => (
                                    <tr key={service.idService} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                        <td style={st.td}>
                                            <div style={{ fontWeight: '600', color: '#0f172a', fontSize: '13px' }}>{service.nom}</div>
                                            <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>{service.description?.length > 50 ? service.description.substring(0, 50) + '...' : service.description}</div>
                                        </td>
                                        <td style={st.td}><span style={{ ...st.badge, ...st.badgeBlue }}>{service.categorie}</span></td>
                                        <td style={{ ...st.td, fontWeight: '700', color: '#0f172a' }}>{service.prix} MAD</td>
                                        <td style={st.td}>
                                            <span style={service.disponibilite ? { ...st.badge, ...st.badgeGreen } : { ...st.badge, ...st.badgeRed }}>
                                                {service.disponibilite ? '● Available' : '● Unavailable'}
                                            </span>
                                        </td>
                                        <td style={st.td}>
                                            <button style={st.infoBtn} onClick={() => handleEdit(service)}>✏️ Edit</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </FournisseurLayout>
    );
};

export default FournisseurServices;