import { useState, useEffect } from 'react';
import AdminLayout, { st } from './AdminLayout';
import api from '../../services/api';

const AdminServices = () => {
    const [services, setServices] = useState([]);
    const [fournisseurs, setFournisseurs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({ nom: '', description: '', categorie: '', prix: '', disponibilite: true, idFournisseur: '' });
    const [errors, setErrors] = useState({});

    useEffect(() => { fetchServices(); fetchFournisseurs(); }, []);

    const fetchServices = async () => {
        try { const res = await api.get('/services'); setServices(res.data); }
        catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const fetchFournisseurs = async () => {
        try { const res = await api.get('/users/fournisseurs'); setFournisseurs(res.data); }
        catch (err) { console.error(err); }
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

        if (!formData.prix) newErrors.prix = 'Price is required';
        else if (isNaN(formData.prix) || parseFloat(formData.prix) <= 0) newErrors.prix = 'Price must be a positive number';
        else if (parseFloat(formData.prix) > 100000) newErrors.prix = 'Price seems too high';

        if (!formData.categorie) newErrors.categorie = 'Please select a category';

        if (!formData.idFournisseur) newErrors.idFournisseur = 'Please select a provider';

        if (!formData.description.trim()) newErrors.description = 'Description is required';
        else if (formData.description.trim().length < 10) newErrors.description = 'Description must be at least 10 characters';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        if (!validate()) return;
        try {
            await api.post('/services', { ...formData, prix: parseFloat(formData.prix), idFournisseur: parseInt(formData.idFournisseur) });
            setSuccess('Service created ✅');
            setShowForm(false);
            setFormData({ nom: '', description: '', categorie: '', prix: '', disponibilite: true, idFournisseur: '' });
            setErrors({});
            fetchServices();
        } catch (err) { setError(err.response?.data?.message || 'Error'); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this service?')) return;
        try { await api.delete(`/services/${id}`); setSuccess('Deleted ✅'); fetchServices(); }
        catch (err) { setError('Error deleting'); }
    };

    const inputStyle = (field) => ({
        width: '100%', padding: '8px 12px', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box',
        border: errors[field] ? '1px solid #e53e3e' : '1px solid #e2e8f0',
    });

    const categories = ['tous', ...new Set(services.map(s => s.categorie))];
    const filtered = services
        .filter(s => filter === 'tous' || s.categorie === filter)
        .filter(s => s.nom.toLowerCase().includes(search.toLowerCase()) || (s.fournisseurNom || '').toLowerCase().includes(search.toLowerCase()));

    return (
        <AdminLayout title="Service Catalog">

            <div style={st.statsGrid3}>
                {[
                    { label: 'Total Services', value: services.length, color: '#eff6ff', textColor: '#3b82f6', icon: '🛠️' },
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

            {/* Create form */}
            {showForm && (
                <div style={{ ...st.card, marginBottom: '16px', padding: '20px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>➕ New Service</h3>
                    {error && <div style={{ backgroundColor: '#fff1f2', color: '#e11d48', padding: '10px 14px', borderRadius: '8px', marginBottom: '12px', fontSize: '13px' }}>⚠ {error}</div>}
                    {success && <div style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '10px 14px', borderRadius: '8px', marginBottom: '12px', fontSize: '13px' }}>{success}</div>}
                    <form onSubmit={handleCreate}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '12px' }}>

                            {/* Name */}
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Name *</label>
                                <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Service name" style={inputStyle('nom')} />
                                {errors.nom && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.nom}</p>}
                            </div>

                            {/* Price */}
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Price (MAD) *</label>
                                <input type="number" name="prix" value={formData.prix} onChange={handleChange} placeholder="150" style={inputStyle('prix')} min="1" />
                                {errors.prix && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.prix}</p>}
                            </div>

                            {/* Category */}
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Category *</label>
                                <select name="categorie" value={formData.categorie} onChange={handleChange} style={inputStyle('categorie')}>
                                    <option value="">Select</option>
                                    {['IT Support','Network','Security','Data','Web','Mobile','Other'].map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                {errors.categorie && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.categorie}</p>}
                            </div>

                            {/* Provider */}
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Provider *</label>
                                <select name="idFournisseur" value={formData.idFournisseur} onChange={handleChange} style={inputStyle('idFournisseur')}>
                                    <option value="">Select provider</option>
                                    {fournisseurs.map(f => <option key={f.idFournisseur} value={f.idFournisseur}>{f.nom}</option>)}
                                </select>
                                {errors.idFournisseur && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.idFournisseur}</p>}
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
                                placeholder="Describe the service..."
                                style={{ ...inputStyle('description'), resize: 'vertical', fontFamily: 'inherit' }}
                            />
                            {errors.description && <p style={{ color: '#e53e3e', fontSize: '11px', marginTop: '4px' }}>⚠ {errors.description}</p>}
                            <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>{formData.description.length} characters</p>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <button type="button" style={st.filterBtn} onClick={() => { setShowForm(false); setErrors({}); }}>Cancel</button>
                            <button type="submit" style={st.primaryBtn}>Create Service</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Table */}
            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>All Services</h3>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <div style={st.searchBoxInline}>
                            <span style={{ fontSize: '13px', color: '#94a3b8' }}>🔍</span>
                            <input type="text" placeholder="Search services..." value={search} onChange={e => setSearch(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: '13px', color: '#475569', width: '100%', backgroundColor: 'transparent' }} />
                        </div>
                        <button style={st.primaryBtn} onClick={() => { setShowForm(!showForm); setErrors({}); }}>
                            {showForm ? '✕ Cancel' : '+ New Service'}
                        </button>
                    </div>
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {categories.map(cat => (
                        <button key={cat} style={filter === cat ? st.filterBtnActive : st.filterBtn} onClick={() => setFilter(cat)}>
                            {cat === 'tous' ? 'All' : cat}
                        </button>
                    ))}
                </div>

                <table style={st.table}>
                    <thead>
                        <tr style={st.thead}>
                            <th style={st.th}>SERVICE</th>
                            <th style={st.th}>CATEGORY</th>
                            <th style={st.th}>PROVIDER</th>
                            <th style={st.th}>PRICE</th>
                            <th style={st.th}>STATUS</th>
                            <th style={st.th}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="6" style={st.tdEmpty}>Loading...</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan="6" style={st.tdEmpty}>No services found</td></tr>
                        ) : (
                            filtered.map((s, i) => (
                                <tr key={s.idService} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                    <td style={st.td}>
                                        <div style={{ fontWeight: '600', color: '#0f172a', fontSize: '13px' }}>{s.nom}</div>
                                        <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>{s.description?.substring(0, 40)}...</div>
                                    </td>
                                    <td style={st.td}><span style={{ ...st.badge, ...st.badgeBlue }}>{s.categorie}</span></td>
                                    <td style={st.td}>{s.fournisseurNom}</td>
                                    <td style={{ ...st.td, fontWeight: '700', color: '#0f172a' }}>{s.prix} MAD</td>
                                    <td style={st.td}>
                                        <span style={s.disponibilite ? { ...st.badge, ...st.badgeGreen } : { ...st.badge, ...st.badgeRed }}>
                                            {s.disponibilite ? '● Available' : '● Unavailable'}
                                        </span>
                                    </td>
                                    <td style={st.td}>
                                        <button style={{ backgroundColor: '#fff1f2', color: '#e11d48', border: '1px solid #fecdd3', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }} onClick={() => handleDelete(s.idService)}>🗑️</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default AdminServices;