import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout, { st } from './AdminLayout';
import api from '../../services/api';

const AdminUsers = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('tous');
    const [search, setSearch] = useState('');

    useEffect(() => { fetchUsers(); }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (err) { console.error(err); }
        finally { setLoading(false); }
    };

    const getRoleStyle = (role) => {
        switch (role) {
            case 'client': return { ...st.badge, ...st.badgeBlue };
            case 'fournisseur': return { ...st.badge, ...st.badgeGreen };
            case 'admin': return { ...st.badge, ...st.badgeRed };
            default: return st.badge;
        }
    };

    const filteredUsers = users
        .filter(u => filter === 'tous' || u.role === filter)
        .filter(u =>
            u.nom.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase())
        );

    const clients = users.filter(u => u.role === 'client').length;
    const fournisseurs = users.filter(u => u.role === 'fournisseur').length;
    const admins = users.filter(u => u.role === 'admin').length;

    return (
        <AdminLayout title="User Management">

            {/* Stats */}
            <div style={st.statsGrid4}>
                <div style={st.statCard}>
                    <div style={st.statCardTop}>
                        <div style={st.statIcon}>👥</div>
                    </div>
                    <div style={st.statValue}>{users.length}</div>
                    <div style={st.statLabel}>Total Users</div>
                </div>
                <div style={st.statCard}>
                    <div style={st.statCardTop}>
                        <div style={{ ...st.statIcon, backgroundColor: '#eff6ff', color: '#3b82f6' }}>👤</div>
                    </div>
                    <div style={st.statValue}>{clients}</div>
                    <div style={st.statLabel}>Total Clients</div>
                </div>
                <div style={st.statCard}>
                    <div style={st.statCardTop}>
                        <div style={{ ...st.statIcon, backgroundColor: '#f0fdf4', color: '#16a34a' }}>🔧</div>
                    </div>
                    <div style={st.statValue}>{fournisseurs}</div>
                    <div style={st.statLabel}>Total Providers</div>
                </div>
                <div style={st.statCard}>
                    <div style={st.statCardTop}>
                        <div style={{ ...st.statIcon, backgroundColor: '#fff1f2', color: '#e11d48' }}>⚙️</div>
                    </div>
                    <div style={st.statValue}>{admins}</div>
                    <div style={st.statLabel}>Admins</div>
                </div>
            </div>

            {/* Table */}
            <div style={st.card}>
                <div style={st.tableHeader}>
                    <h3 style={st.tableTitle}>All Users</h3>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <div style={st.searchBoxInline}>
                            <span style={{ fontSize: '13px', color: '#94a3b8' }}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                style={{ border: 'none', outline: 'none', fontSize: '13px', color: '#475569', width: '100%', backgroundColor: 'transparent' }}
                            />
                        </div>
                        <button style={st.primaryBtn} onClick={() => navigate('/register')}>+ Add New User</button>
                    </div>
                </div>

                <div style={{ padding: '12px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', gap: '8px' }}>
                    {['tous', 'client', 'fournisseur', 'admin'].map(f => (
                        <button
                            key={f}
                            style={filter === f ? st.filterBtnActive : st.filterBtn}
                            onClick={() => setFilter(f)}
                        >
                            {f === 'tous' ? 'All' : f === 'client' ? 'Clients' : f === 'fournisseur' ? 'Providers' : 'Admins'}
                        </button>
                    ))}
                </div>

                <table style={st.table}>
                    <thead>
                        <tr style={st.thead}>
                            <th style={st.th}>USER</th>
                            <th style={st.th}>ROLE</th>
                            <th style={st.th}>EMAIL ADDRESS</th>
                            <th style={st.th}>STATUS</th>
                            <th style={st.th}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="5" style={st.tdEmpty}>Loading...</td></tr>
                        ) : filteredUsers.length === 0 ? (
                            <tr><td colSpan="5" style={st.tdEmpty}>No users found</td></tr>
                        ) : (
                            filteredUsers.map((u, i) => (
                                <tr key={u.idUser} style={i % 2 === 0 ? st.trEven : st.trOdd}>
                                    <td style={st.td}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#eff6ff', color: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700' }}>
                                                {u.nom.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>{u.nom}</div>
                                                <div style={{ fontSize: '11px', color: '#94a3b8' }}>#{u.idUser}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td style={st.td}>
                                        <span style={getRoleStyle(u.role)}>
                                            {u.role === 'client' ? 'Client' : u.role === 'fournisseur' ? 'Provider' : 'Admin'}
                                        </span>
                                    </td>
                                    <td style={st.td}>{u.email}</td>
                                    <td style={st.td}>
                                        <span style={{ ...st.badge, ...st.badgeGreen }}>● Active</span>
                                    </td>
                                    <td style={st.td}>
                                        <div style={{ display: 'flex', gap: '6px' }}>
                                            <button style={{ ...st.filterBtn, padding: '5px 10px', fontSize: '12px' }}>✏️</button>
                                            <button style={{ backgroundColor: '#fff1f2', color: '#e11d48', border: '1px solid #fecdd3', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>🗑️</button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                <div style={{ padding: '14px 20px', borderTop: '1px solid #f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '13px', color: '#94a3b8' }}>Showing {filteredUsers.length} of {users.length} records</span>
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

export default AdminUsers;