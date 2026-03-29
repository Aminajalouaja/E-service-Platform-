import { useState, useEffect } from 'react';
import AdminLayout, { st } from './AdminLayout';
import api from '../../services/api';

const AdminFactures = () => {
    const [factures, setFactures] = useState([]);
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');
    const [showForm, setShowForm] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({ idRequest: '', montant: '', dateEcheance: '' });

    useEffect(() => { fetchFactures(); fetchRequests(); }, []);

    const fetchFactures = async () => {
        try { const res = await api.get('/factures'); setFactures(res.data); }
        catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const fetchRequests = async () => {
        try { const res = await api.get('/requests'); setRequests(res.data.filter(r => r.statut === 'terminee')); }
        catch (err) { console.error(err); }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        setError(''); setSuccess('');
        try {
            await api.post('/factures', { idRequest: parseInt(formData.idRequest), montant: parseFloat(formData.montant), dateEcheance: formData.dateEcheance });
            setSuccess('Facture generated ✅');
            setShowForm(false);
            setFormData({ idRequest: '', montant: '', dateEcheance: '' });
            fetchFactures();
        } catch (err) { setError(err.response?.data?.message || 'Error'); }
    };

    const handleUpdateStatut = async (id, statut) => {
        try { await api.put(`/factures/${id}`, { statut }); fetchFactures(); }
        catch (err) { setError('Error updating'); }
    };

    const getStatutStyle = (statut) => {
        switch (statut) {
            case 'impayee': return { ...st.badge, ...st.badgeOrange };
            case 'payee': return { ...st.badge, ...st.badgeGreen };
            case 'annulee': return { ...st.badge, ...st.badgeGray };
            default: return st.badge;
        }
    };

    const totalRevenue = factures.filter(f => f.statut === 'payee').reduce((sum, f) => sum + f.montant, 0);
    const filtered = factures.filter(f => filter === 'tous' || f.statut === filter);

    return (
        <AdminLayout title="Factures">

            {/* Stats */}
            <div style={st.statsGrid4}>
                {[
                    { label: 'Total Factures', value: factures.length, color: '#eff6ff', textColor: '#3b82f6', icon: '💳' },
                    { label: 'Unpaid', value: factures.filter(f => f.statut === 'impayee').length, color: '#fff7ed', textColor: '#ea580c', icon: '⏳' },
                    { label: 'Paid', value: factures.filter(f => f.statut === 'payee').length, color: '#f0fdf4', textColor: '#16a34a', icon: '✅' },
                    { label: 'Total Revenue', value: `${totalRevenue.toLocaleString()} MAD`, color: '#fefce8', textColor: '#ca8a04', icon: '💰' },
                ].map((s, i) => (
                    <div key={i} style={st.statCard}>
                        <div style={st.statCardTop}>
                            <div style={{ ...st.statIcon, backgroundColor: s.color, color: s.textColor }}>{s.icon}</div>
                        </div>
                        <div style={{ ...st.statValue, fontSize: i === 3 ? '20px' : '26px' }}>{loading ? '...' : s.value}</div>
                        <div style={st.statLabel}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Create form */}
            {showForm && (
                <div style={{ ...st.card, marginBottom: '16px', padding: '20px' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>➕ Generate Facture</h3>
                    {error && <div style={{ backgroundColor: '#fff1f2', color: '#e11d48', padding: '10px 14px', borderRadius: '8px', marginBottom: '12px', fontSize: '13px' }}>{error}</div>}
                    {success && <div style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '10px 14px', borderRadius: '8px', marginBottom: '12px', fontSize: '13px' }}>{success}</div>}
                    <form onSubmit={handleCreate}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '12px' }}>
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Request (Completed)</label>
                                <select name="idRequest" value={formData.idRequest} onChange={e => setFormData({ ...formData, idRequest: e.target.value })} required style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }}>
                                    <option value="">Select request</option>
                                    {requests.map(r => <option key={r.idRequest} value={r.idRequest}>#{r.idRequest} - {r.clientNom} - {r.serviceNom}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Amount (MAD)</label>
                                <input type="number" value={formData.montant} onChange={e => setFormData({ ...formData, montant: e.target.value })} placeholder="150" required style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} />
                            </div>
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', display: 'block', marginBottom: '4px' }}>Due Date</label>
                                <input type="date" value={formData.dateEcheance} onChange={e => setFormData({ ...formData, dateEcheance: e.target.value })} style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <button type="button" style={st.filterBtn} onClick={() => setShowForm(false)}>Cancel</button>
                            <button type="submit" style={st.primaryBtn}>Generate Facture</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Table */}
            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>All Factures</h3>
                    <button style={st.primaryBtn} onClick={() => setShowForm(!showForm)}>
                        {showForm ? '✕ Cancel' : '+ Generate Facture'}
                    </button>
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px' }}>
                    {['tous', 'impayee', 'payee', 'annulee'].map(f => (
                        <button key={f} style={filter === f ? st.filterBtnActive : st.filterBtn} onClick={() => setFilter(f)}>
                            {f === 'tous' ? 'All' : f === 'impayee' ? 'Unpaid' : f === 'payee' ? 'Paid' : 'Cancelled'}
                        </button>
                    ))}
                </div>

                <table style={st.table}>
                    <thead>
                        <tr style={st.thead}>
                            <th style={st.th}>#ID</th>
                            <th style={st.th}>CLIENT</th>
                            <th style={st.th}>SERVICE</th>
                            <th style={st.th}>AMOUNT</th>
                            <th style={st.th}>ISSUED</th>
                            <th style={st.th}>DUE DATE</th>
                            <th style={st.th}>STATUS</th>
                            <th style={st.th}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="8" style={st.tdEmpty}>Loading...</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan="8" style={st.tdEmpty}>No factures found</td></tr>
                        ) : (
                            filtered.map((f, i) => (
                                <tr key={f.idFacture} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                    <td style={st.td}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#64748b', backgroundColor: '#f8fafc', padding: '2px 6px', borderRadius: '4px' }}>
                                            #{String(f.idFacture).padStart(4, '0')}
                                        </span>
                                    </td>
                                    <td style={st.td}>{f.clientNom}</td>
                                    <td style={st.td}>{f.serviceNom}</td>
                                    <td style={{ ...st.td, fontWeight: '700', color: '#0f172a' }}>{f.montant} MAD</td>
                                    <td style={st.td}>{new Date(f.dateEmission).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                                    <td style={st.td}>{f.dateEcheance ? new Date(f.dateEcheance).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}</td>
                                    <td style={st.td}><span style={getStatutStyle(f.statut)}>{f.statut === 'impayee' ? 'Unpaid' : f.statut === 'payee' ? 'Paid' : 'Cancelled'}</span></td>
                                    <td style={st.td}>
                                        {f.statut === 'impayee' && (
                                            <button style={{ backgroundColor: '#fff1f2', color: '#e11d48', border: '1px solid #fecdd3', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }} onClick={() => handleUpdateStatut(f.idFacture, 'annulee')}>Cancel</button>
                                        )}
                                        {f.statut === 'annulee' && (
                                            <button style={{ ...st.filterBtn, padding: '5px 10px', fontSize: '12px' }} onClick={() => handleUpdateStatut(f.idFacture, 'impayee')}>Reactivate</button>
                                        )}
                                        {f.statut === 'payee' && <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: '600' }}>✅ Paid</span>}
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

export default AdminFactures;