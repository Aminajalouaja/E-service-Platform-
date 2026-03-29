import { useState, useEffect } from 'react';
import FournisseurLayout, { st } from './FournisseurLayout';
import api from '../../services/api';

const FournisseurDemandes = () => {
    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');
    const [search, setSearch] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => { fetchDemandes(); }, []);

    const fetchDemandes = async () => {
        try {
            const res = await api.get('/requests/fournisseur');
            setDemandes(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const handleUpdateStatus = async (idRequest, statut) => {
        setError(''); setSuccess('');
        try {
            await api.put(`/requests/${idRequest}/status`, { statut });
            setSuccess(`Status updated to ${statut} ✅`);
            fetchDemandes();
        } catch (err) {
            setError(err.response?.data?.message || 'Error updating status');
        }
    };

    const getStatusStyle = (statut) => {
        switch (statut) {
            case 'en_attente': return { ...st.badge, ...st.badgeOrange };
            case 'acceptee': return { ...st.badge, ...st.badgeBlue };
            case 'terminee': return { ...st.badge, ...st.badgeGreen };
            case 'refusee': return { ...st.badge, ...st.badgeRed };
            default: return st.badge;
        }
    };

    const getStatusLabel = (statut) => {
        switch (statut) {
            case 'en_attente': return '⏳ In Progress';
            case 'acceptee': return '✅ Accepted';
            case 'terminee': return '🏁 Completed';
            case 'refusee': return '❌ Rejected';
            default: return statut;
        }
    };

    const filtered = demandes
        .filter(d => filter === 'tous' || d.statut === filter)
        .filter(d =>
            (d.clientNom || '').toLowerCase().includes(search.toLowerCase()) ||
            (d.serviceNom || '').toLowerCase().includes(search.toLowerCase())
        );

    return (
        <FournisseurLayout title="Mes Demandes">

            {/* Stats */}
            <div style={st.statsGrid4}>
                {[
                    { label: 'Total Demandes', value: demandes.length, color: '#e0f2fe', textColor: '#0284c7', icon: '📋' },
                    { label: 'En Attente', value: demandes.filter(d => d.statut === 'en_attente').length, color: '#fff7ed', textColor: '#ea580c', icon: '⏳' },
                    { label: 'Acceptées', value: demandes.filter(d => d.statut === 'acceptee').length, color: '#f0fdf4', textColor: '#16a34a', icon: '✅' },
                    { label: 'Terminées', value: demandes.filter(d => d.statut === 'terminee').length, color: '#e0f2fe', textColor: '#0284c7', icon: '🏁' },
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

            {error && <div style={{ backgroundColor: '#fff1f2', color: '#e11d48', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>{error}</div>}
            {success && <div style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>{success}</div>}

            {/* Table */}
            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>All Service Requests</h3>
                    <div style={st.searchBoxInline}>
                        <span style={{ fontSize: '13px', color: '#94a3b8' }}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search requests..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            style={{ border: 'none', outline: 'none', fontSize: '13px', color: '#475569', width: '100%', backgroundColor: 'transparent' }}
                        />
                    </div>
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {['tous', 'en_attente', 'acceptee', 'terminee', 'refusee'].map(f => (
                        <button key={f} style={filter === f ? st.filterBtnActive : st.filterBtn} onClick={() => setFilter(f)}>
                            {f === 'tous' ? 'All' : f === 'en_attente' ? '⏳ Pending' : f === 'acceptee' ? '✅ Accepted' : f === 'terminee' ? '🏁 Completed' : '❌ Rejected'}
                        </button>
                    ))}
                </div>

                <table style={st.table}>
                    <thead>
                        <tr style={st.thead}>
                            <th style={st.th}>REQUEST ID</th>
                            <th style={st.th}>CLIENT</th>
                            <th style={st.th}>SERVICE</th>
                            <th style={st.th}>PRICE</th>
                            <th style={st.th}>DESCRIPTION</th>
                            <th style={st.th}>DATE</th>
                            <th style={st.th}>STATUS</th>
                            <th style={st.th}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="8" style={st.tdEmpty}>Loading...</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan="8" style={st.tdEmpty}>No requests found</td></tr>
                        ) : (
                            filtered.map((d, i) => (
                                <tr key={d.idRequest} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                    <td style={st.td}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#64748b', backgroundColor: '#f8fafc', padding: '2px 6px', borderRadius: '4px' }}>
                                            #{String(d.idRequest).padStart(4, '0')}
                                        </span>
                                    </td>
                                    <td style={st.td}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', flexShrink: 0 }}>
                                                {d.clientNom?.charAt(0)}
                                            </div>
                                            <span style={{ fontWeight: '600', color: '#0f172a' }}>{d.clientNom}</span>
                                        </div>
                                    </td>
                                    <td style={st.td}>{d.serviceNom}</td>
                                    <td style={{ ...st.td, fontWeight: '700', color: '#0f172a' }}>{d.servicePrix} MAD</td>
                                    <td style={{ ...st.td, maxWidth: '200px' }}>
                                        <span style={{ color: '#64748b', fontSize: '12px' }}>
                                            {d.description?.length > 45 ? d.description.substring(0, 45) + '...' : d.description}
                                        </span>
                                    </td>
                                    <td style={st.td}>
                                        {new Date(d.dateCreation).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td style={st.td}>
                                        <span style={getStatusStyle(d.statut)}>{getStatusLabel(d.statut)}</span>
                                    </td>
                                    <td style={st.td}>
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {d.statut === 'en_attente' && (
                                                <>
                                                    <button style={st.successBtn} onClick={() => handleUpdateStatus(d.idRequest, 'acceptee')}>Accept</button>
                                                    <button style={st.dangerBtn} onClick={() => handleUpdateStatus(d.idRequest, 'refusee')}>Reject</button>
                                                </>
                                            )}
                                            {d.statut === 'acceptee' && (
                                                <button style={st.infoBtn} onClick={() => handleUpdateStatus(d.idRequest, 'terminee')}>Complete</button>
                                            )}
                                            {(d.statut === 'terminee' || d.statut === 'refusee') && (
                                                <span style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic' }}>Closed</span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                <div style={{ padding: '14px 20px', borderTop: '1px solid #f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: '#94a3b8' }}>Showing {filtered.length} of {demandes.length} records</span>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        <button style={{ ...st.filterBtn, padding: '5px 12px' }}>Previous</button>
                        <button style={{ ...st.filterBtnActive, padding: '5px 12px' }}>1</button>
                        <button style={{ ...st.filterBtn, padding: '5px 12px' }}>Next</button>
                    </div>
                </div>
            </div>
        </FournisseurLayout>
    );
};

export default FournisseurDemandes;