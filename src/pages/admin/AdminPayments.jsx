import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CreditCard, ArrowLeft, Download, Filter, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';

export default function AdminPayments() {
    const [payments, setPayments] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        setLoading(true);
        try {
            const res = await api.get('/admin/payments');
            setPayments(res.data.data || []);
            setFiltered(res.data.data || []);
        } catch (err) {
            toast.error('Failed to fetch payments');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const result = payments.filter(p =>
            p.razorpayPaymentId?.toLowerCase().includes(search.toLowerCase()) ||
            p.razorpayOrderId?.toLowerCase().includes(search.toLowerCase())
        );
        setFiltered(result);
    }, [search, payments]);

    const statusStyles = {
        SUCCESS: { bg: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', text: 'Completed' },
        PENDING: { bg: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24', text: 'Processing' },
        FAILED: { bg: 'rgba(239, 68, 68, 0.15)', color: '#f87171', text: 'Declined' },
    };

    return (
        <div style={{ 
            background: 'radial-gradient(circle at bottom left, #1e1b4b, #0f172a)', 
            minHeight: '100vh',
            color: '#f8fafc',
            fontFamily: "'Plus Jakarta Sans', sans-serif" 
        }}>
            <Navbar />

            <style>{`
                .glass-panel {
                    background: rgba(30, 41, 59, 0.5);
                    backdrop-filter: blur(16px);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 24px;
                }
                .search-focus:focus-within {
                    border-color: #6366f1 !important;
                    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
                }
                .custom-table th {
                    color: #94a3b8;
                    font-size: 12px;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    padding: 20px;
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                }
                .custom-table td {
                    padding: 20px;
                    border-bottom: 1px solid rgba(255,255,255,0.02);
                }
            `}</style>

            <main className="container" style={{ maxWidth: 1200, margin: '0 auto', padding: '120px 20px 60px' }}>
                
                {/* Top Navigation & Title */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    style={{ marginBottom: 40 }}
                >
                    <Link to="/admin/dashboard" style={{ 
                        display: 'inline-flex', alignItems: 'center', gap: 8, 
                        color: '#6366f1', textDecoration: 'none', fontWeight: 600, fontSize: 14,
                        marginBottom: 20
                    }}>
                        <ArrowLeft size={16} /> Back to Dashboard
                    </Link>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
                        <div>
                            <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-0.02em' }}>Financial <span style={{ color: '#6366f1' }}>Ledger</span></h1>
                            <p style={{ color: '#94a3b8', marginTop: 8 }}>Monitoring {payments.length} verified transactions across the network.</p>
                        </div>
                        <button style={{ 
                            background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', border: '1px solid rgba(99, 102, 241, 0.2)',
                            padding: '12px 20px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, cursor: 'pointer'
                        }}>
                            <Download size={18} /> Export CSV
                        </button>
                    </div>
                </motion.div>

                {/* Filters & Search Card */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel search-focus" 
                    style={{ padding: '8px', marginBottom: 32, display: 'flex', alignItems: 'center', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                    <div style={{ padding: '0 20px', color: '#6366f1' }}><Search size={20} /></div>
                    <input
                        type="text"
                        placeholder="Search by Payment ID, Order ID, or Customer Reference..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ 
                            background: 'transparent', border: 'none', color: '#fff', 
                            padding: '16px 0', width: '100%', outline: 'none', fontSize: 16 
                        }}
                    />
                    <div style={{ display: 'flex', gap: 8, paddingRight: 8 }}>
                        <button style={{ background: 'rgba(255,255,255,0.05)', border: 'none', color: '#94a3b8', padding: '10px 16px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Filter size={16} /> Filter
                        </button>
                    </div>
                </motion.div>

                {/* Table Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel" 
                    style={{ overflow: 'hidden' }}
                >
                    {loading ? (
                        <div style={{ padding: 100, textAlign: 'center' }}>
                            <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                style={{ width: 40, height: 40, border: '3px solid #334155', borderTopColor: '#6366f1', borderRadius: '50%', margin: '0 auto' }}
                            />
                        </div>
                    ) : filtered.length === 0 ? (
                        <div style={{ padding: 100, textAlign: 'center' }}>
                            <CreditCard size={48} color="#334155" style={{ marginBottom: 20 }} />
                            <h3 style={{ color: '#94a3b8' }}>No transactions match your search</h3>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table className="custom-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr>
                                        <th style={{ textAlign: 'left' }}>Transaction Detail</th>
                                        <th style={{ textAlign: 'left' }}>Status</th>
                                        <th style={{ textAlign: 'left' }}>Date</th>
                                        <th style={{ textAlign: 'right' }}>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <AnimatePresence>
                                        {filtered.map((payment, index) => (
                                            <motion.tr 
                                                key={payment.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.03 }}
                                                whileHover={{ background: 'rgba(255,255,255,0.02)' }}
                                            >
                                                <td>
                                                    <div style={{ fontWeight: 700, color: '#f8fafc', marginBottom: 4 }}>
                                                        {payment.razorpayPaymentId || 'N/A'}
                                                    </div>
                                                    <div style={{ fontSize: 12, color: '#64748b', fontFamily: 'monospace' }}>
                                                        ORD: {payment.razorpayOrderId}
                                                    </div>
                                                </td>
                                                <td>
                                                    <span style={{ 
                                                        padding: '6px 12px', borderRadius: '8px', fontSize: 11, fontWeight: 700,
                                                        background: statusStyles[payment.status]?.bg || 'rgba(255,255,255,0.05)',
                                                        color: statusStyles[payment.status]?.color || '#94a3b8'
                                                    }}>
                                                        {statusStyles[payment.status]?.text || payment.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94a3b8', fontSize: 13 }}>
                                                        <Calendar size={14} />
                                                        {new Date(payment.createdAt).toLocaleDateString('en-GB', {
                                                            day: '2-digit', month: 'short', year: 'numeric'
                                                        })}
                                                    </div>
                                                </td>
                                                <td style={{ textAlign: 'right' }}>
                                                    <div style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>
                                                        ₹{payment.amount.toLocaleString()}
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>
                    )}
                </motion.div>

                <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center' }}>
                    <div style={{ background: 'rgba(30, 41, 59, 0.5)', padding: '8px 20px', borderRadius: '100px', fontSize: 12, color: '#64748b', border: '1px solid rgba(255,255,255,0.05)' }}>
                        Showing <b>{filtered.length}</b> of <b>{payments.length}</b> total records
                    </div>
                </div>
            </main>
        </div>
    );
}