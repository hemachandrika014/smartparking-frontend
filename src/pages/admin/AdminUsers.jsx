import { useState, useEffect } from 'react';
import { 
    Search, Edit3, Trash, User, Loader2, Check, X, 
    UserPlus, Fingerprint, ShieldCheck, Mail, Phone, Zap 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editRole, setEditRole] = useState('');

    useEffect(() => { fetchUsers(); }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data.data || []);
            setFiltered(res.data.data || []);
        } catch (err) {
            toast.error('Sync failed');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const result = users.filter(u =>
            u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
            u.email?.toLowerCase().includes(search.toLowerCase())
        );
        setFiltered(result);
    }, [search, users]);

    const updateUserRole = async (userId) => {
        try {
            await api.put(`/admin/users/${userId}`, { role: editRole, enabled: true });
            toast.success('Permissions updated');
            setEditingId(null);
            fetchUsers();
        } catch (err) {
            toast.error('Update failed');
        }
    };

    // Responsive Theme Constants
    const theme = {
        bg: '#050505',
        card: '#111111',
        border: '#222222',
        accent: '#10b981', // Emerald
        text: '#ffffff',
        textMuted: '#888888'
    };

    return (
        <div style={{ background: theme.bg, minHeight: '100vh', color: theme.text, fontFamily: 'Inter, system-ui, sans-serif' }}>
            <Navbar />

            <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '100px 20px 40px' }}>
                
                {/* Header Section */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', marginBottom: '40px' }}>
                    <div style={{ flex: '1 1 300px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: theme.accent, marginBottom: '8px' }}>
                            <Zap size={16} fill={theme.accent} />
                            <span style={{ fontSize: '12px', fontWeight: 'bold', letterSpacing: '2px' }}>ADMIN CONSOLE</span>
                        </div>
                        <h1 style={{ fontSize: '32px', fontWeight: '800', margin: 0, letterSpacing: '-1px' }}> Directory</h1>
                    </div>

                    {/* Responsive Search Bar */}
                    <div style={{ position: 'relative', flex: '1 1 350px', maxWidth: '100%' }}>
                        <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: theme.textMuted }} />
                        <input 
                            style={{
                                width: '100%', padding: '14px 14px 14px 48px', background: theme.card,
                                border: `1px solid ${theme.border}`, borderRadius: '14px', color: '#fff',
                                fontSize: '14px', outline: 'none', transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                boxSizing: 'border-box'
                            }}
                            placeholder="Find a member..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onFocus={(e) => e.target.style.borderColor = theme.accent}
                            onBlur={(e) => e.target.style.borderColor = theme.border}
                        />
                    </div>
                </div>

                {/* Animated List Container */}
                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>
                        <Loader2 size={32} style={{ animation: 'spin 1s linear infinite', color: theme.accent }} />
                    </div>
                ) : (
                    <motion.div layout style={{ display: 'grid', gap: '12px' }}>
                        <AnimatePresence mode='popLayout'>
                            {filtered.map((user) => (
                                <motion.div
                                    key={user.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    whileHover={{ translateY: -2, borderColor: '#333' }}
                                    style={{
                                        background: theme.card,
                                        border: `1px solid ${theme.border}`,
                                        borderRadius: '16px',
                                        padding: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        flexWrap: 'wrap',
                                        gap: '20px'
                                    }}
                                >
                                    {/* User Identity */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 250px' }}>
                                        <div style={{ position: 'relative' }}>
                                            <div style={{ width: '45px', height: '45px', background: '#1a1a1a', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #333' }}>
                                                <User size={20} color={theme.textMuted} />
                                            </div>
                                            {user.role === 'ROLE_ADMIN' && (
                                                <div style={{ position: 'absolute', bottom: -4, right: -4, background: theme.accent, borderRadius: '50%', padding: '3px' }}>
                                                    <ShieldCheck size={10} color="#000" />
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '700', fontSize: '15px' }}>{user.fullName}</div>
                                            <div style={{ color: theme.textMuted, fontSize: '13px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                <Mail size={12} /> {user.email}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Role Management */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: '180px' }}>
                                        {editingId === user.id ? (
                                            <select 
                                                value={editRole} 
                                                onChange={(e) => setEditRole(e.target.value)}
                                                style={{ background: '#000', color: '#fff', border: `1px solid ${theme.accent}`, borderRadius: '8px', padding: '6px 10px', fontSize: '12px' }}
                                            >
                                                <option value="ROLE_USER">USER</option>
                                                <option value="ROLE_PARKING_OWNER">OWNER</option>
                                                <option value="ROLE_ADMIN">ADMIN</option>
                                            </select>
                                        ) : (
                                            <div style={{ fontSize: '11px', fontWeight: '800', letterSpacing: '1px', opacity: 0.6 }}>
                                                {user.role?.split('_').pop()}
                                            </div>
                                        )}
                                    </div>

                                    {/* Responsive Buttons */}
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        {editingId === user.id ? (
                                            <>
                                                <button onClick={() => updateUserRole(user.id)} style={{ background: theme.accent, color: '#000', border: 'none', borderRadius: '10px', padding: '10px 20px', fontWeight: 'bold', cursor: 'pointer' }}>Apply</button>
                                                <button onClick={() => setEditingId(null)} style={{ background: 'transparent', color: '#fff', border: `1px solid ${theme.border}`, borderRadius: '10px', padding: '10px 15px', cursor: 'pointer' }}>Cancel</button>
                                            </>
                                        ) : (
                                            <>
                                                <button onClick={() => { setEditingId(user.id); setEditRole(user.role); }} style={iconButtonStyle}>
                                                    <Edit3 size={18} />
                                                </button>
                                                <button style={{ ...iconButtonStyle, color: '#ff4444' }}>
                                                    <Trash size={18} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>

            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @media (max-width: 600px) {
                    h1 { font-size: 24px !important; }
                    input { padding: 12px 12px 12px 40px !important; }
                }
            `}</style>
        </div>
    );
}

const iconButtonStyle = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid #222',
    color: '#888',
    padding: '10px',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: '0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
};