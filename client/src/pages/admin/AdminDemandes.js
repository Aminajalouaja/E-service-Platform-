import { useState, useEffect } from 'react';
import AdminLayout, { st } from './AdminLayout';
import api from '../../services/api';

const AdminDemandes = () => {
    const [demandes, setDemandes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');
    const [search, setSearch] = useState('');

    useEffect(() => { fetchDemandes(); }, []);

    const fetchDemandes = async () => {
        try {
            const res = await api.get('/requests');
            setDemandes(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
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
            case 'en_attente': return 'In Progress';
            case 'acceptee': return 'Accepted';
            case 'terminee': return 'Completed';
            case 'refusee': return 'Rejected';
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
        <AdminLayout title="Service Requests">

            {/* Stats */}
            <div style={st.statsGrid4}>
                {[
                    { label: 'Total Requests', value: demandes.length, color: '#eff6ff', textColor: '#3b82f6', icon: '📋' },
                    { label: 'In Progress', value: demandes.filter(d => d.statut === 'en_attente').length, color: '#fff7ed', textColor: '#ea580c', icon: '⏳' },
                    { label: 'Completed', value: demandes.filter(d => d.statut === 'terminee').length, color: '#f0fdf4', textColor: '#16a34a', icon: '✅' },
                    { label: 'Rejected', value: demandes.filter(d => d.statut === 'refusee').length, color: '#fff1f2', textColor: '#e11d48', icon: '❌' },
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

            {/* Table */}
            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>All Service Requests</h3>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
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
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px' }}>
                    {['tous', 'en_attente', 'acceptee', 'terminee', 'refusee'].map(f => (
                        <button key={f} style={filter === f ? st.filterBtnActive : st.filterBtn} onClick={() => setFilter(f)}>
                            {f === 'tous' ? 'All' : f === 'en_attente' ? 'In Progress' : f === 'acceptee' ? 'Accepted' : f === 'terminee' ? 'Completed' : 'Rejected'}
                        </button>
                    ))}
                </div>

                <table style={st.table}>
                    <thead>
                        <tr style={st.thead}>
                            <th style={st.th}>REQUEST ID</th>
                            <th style={st.th}>SERVICE NAME</th>
                            <th style={st.th}>USER</th>
                            <th style={st.th}>PROVIDER</th>
                            <th style={st.th}>STATUS</th>
                            <th style={st.th}>DATE</th>
                            <th style={st.th}>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="7" style={st.tdEmpty}>Loading...</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan="7" style={st.tdEmpty}>No requests found</td></tr>
                        ) : (
                            filtered.map((d, i) => (
                                <tr key={d.idRequest} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                    <td style={st.td}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#64748b', backgroundColor: '#f8fafc', padding: '2px 6px', borderRadius: '4px' }}>
                                            #{String(d.idRequest).padStart(4, '0')}
                                        </span>
                                    </td>
                                    <td style={st.td}>{d.serviceNom}</td>
                                    <td style={st.td}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700' }}>
                                                {d.clientNom?.charAt(0)}
                                            </div>
                                            <span>{d.clientNom}</span>
                                        </div>
                                    </td>
                                    <td style={st.td}>{d.fournisseurNom}</td>
                                    <td style={st.td}>
                                        <span style={getStatusStyle(d.statut)}>{getStatusLabel(d.statut)}</span>
                                    </td>
                                    <td style={st.td}>
                                        {new Date(d.dateCreation).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td style={st.td}>
                                        <button style={{ backgroundColor: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#94a3b8' }}>⋯</button>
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
        </AdminLayout>
    );
};

export default AdminDemandes;