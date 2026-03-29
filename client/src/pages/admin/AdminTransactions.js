import { useState, useEffect } from 'react';
import AdminLayout, { st } from './AdminLayout';
import api from '../../services/api';

const AdminTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');
    const [search, setSearch] = useState('');

    useEffect(() => { fetchTransactions(); }, []);

    const fetchTransactions = async () => {
        try { const res = await api.get('/paiements'); setTransactions(res.data); }
        catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const getModeStyle = (mode) => {
        switch (mode) {
            case 'carte': return { ...st.badge, ...st.badgeBlue };
            case 'virement': return { ...st.badge, backgroundColor: '#fefce8', color: '#ca8a04' };
            case 'paypal': return { ...st.badge, backgroundColor: '#f5f3ff', color: '#7c3aed' };
            default: return st.badge;
        }
    };

    const totalRevenue = transactions.filter(t => t.statut === 'succes').reduce((sum, t) => sum + t.montant, 0);

    const filtered = transactions
        .filter(t => filter === 'tous' || t.statut === filter)
        .filter(t =>
            (t.clientNom || '').toLowerCase().includes(search.toLowerCase()) ||
            (t.serviceNom || '').toLowerCase().includes(search.toLowerCase())
        );

    return (
        <AdminLayout title="Revenue & Transactions">

            {/* Stats */}
            <div style={st.statsGrid4}>
                {[
                    { label: 'Total Transactions', value: transactions.length, color: '#eff6ff', textColor: '#3b82f6', icon: '💳' },
                    { label: 'Successful', value: transactions.filter(t => t.statut === 'succes').length, color: '#f0fdf4', textColor: '#16a34a', icon: '✅' },
                    { label: 'Failed', value: transactions.filter(t => t.statut === 'echec').length, color: '#fff1f2', textColor: '#e11d48', icon: '❌' },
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

            {/* Table */}
            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>All Transactions</h3>
                    <div style={st.searchBoxInline}>
                        <span style={{ fontSize: '13px', color: '#94a3b8' }}>🔍</span>
                        <input type="text" placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: '13px', color: '#475569', width: '100%', backgroundColor: 'transparent' }} />
                    </div>
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px' }}>
                    {['tous', 'succes', 'echec', 'en_attente'].map(f => (
                        <button key={f} style={filter === f ? st.filterBtnActive : st.filterBtn} onClick={() => setFilter(f)}>
                            {f === 'tous' ? 'All' : f === 'succes' ? 'Successful' : f === 'echec' ? 'Failed' : 'Pending'}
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
                            <th style={st.th}>METHOD</th>
                            <th style={st.th}>DATE</th>
                            <th style={st.th}>STATUS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="7" style={st.tdEmpty}>Loading...</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan="7" style={st.tdEmpty}>No transactions found</td></tr>
                        ) : (
                            filtered.map((t, i) => (
                                <tr key={t.idTransaction} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                    <td style={st.td}>
                                        <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#64748b', backgroundColor: '#f8fafc', padding: '2px 6px', borderRadius: '4px' }}>
                                            #{String(t.idTransaction).padStart(4, '0')}
                                        </span>
                                    </td>
                                    <td style={st.td}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700' }}>
                                                {t.clientNom?.charAt(0)}
                                            </div>
                                            <span>{t.clientNom}</span>
                                        </div>
                                    </td>
                                    <td style={st.td}>{t.serviceNom}</td>
                                    <td style={{ ...st.td, fontWeight: '700', color: '#0f172a' }}>{t.montant} MAD</td>
                                    <td style={st.td}><span style={getModeStyle(t.modePaiement)}>{t.modePaiement === 'carte' ? '💳 Card' : t.modePaiement === 'virement' ? '🏦 Transfer' : '🅿️ PayPal'}</span></td>
                                    <td style={st.td}>{new Date(t.datePaiement).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                                    <td style={st.td}>
                                        <span style={t.statut === 'succes' ? { ...st.badge, ...st.badgeGreen } : t.statut === 'echec' ? { ...st.badge, ...st.badgeRed } : { ...st.badge, ...st.badgeOrange }}>
                                            {t.statut === 'succes' ? '✅ Success' : t.statut === 'echec' ? '❌ Failed' : '⏳ Pending'}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                <div style={{ padding: '14px 20px', borderTop: '1px solid #f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: '#94a3b8' }}>Showing {filtered.length} of {transactions.length} records</span>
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

export default AdminTransactions;