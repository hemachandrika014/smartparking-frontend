import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, MapPin, Zap, TrendingUp, BarChart3,
    Coins, ArrowRight, Activity, ShieldCheck, CreditCard
} from 'lucide-react';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAdminStats();
    }, []);

    const fetchAdminStats = async () => {
        setLoading(true);
        try {
            const res = await api.get('/admin/dashboard');
            setStats(res.data.data);
        } catch (err) {
            console.error('Failed to fetch stats', err);
        } finally {
            setLoading(false);
        }
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { 
            opacity: 1, 
            transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
    };

    if (loading) {
        return (
            <div style={{ background: '#0f172a', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        style={{ width: 50, height: 50, border: '4px solid #334155', borderTopColor: '#6366f1', borderRadius: '50%' }}
                    />
                </div>
            </div>
        );
    }

    const statCards = [
        { icon: <Users size={22} />, label: 'Total Users', value: stats?.totalUsers, color: '#818cf8', glow: 'rgba(99, 102, 241, 0.2)' },
        { icon: <MapPin size={22} />, label: 'Locations', value: stats?.totalLocations, color: '#fbbf24', glow: 'rgba(251, 191, 36, 0.2)' },
        { icon: <Zap size={22} />, label: 'Total Slots', value: stats?.totalSlots, color: '#34d399', glow: 'rgba(52, 211, 153, 0.2)' },
        { icon: <Coins size={22} />, label: 'Available', value: stats?.availableSlots, color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.2)' },
        { icon: <TrendingUp size={22} />, label: 'Total Bookings', value: stats?.totalBookings, color: '#f87171', glow: 'rgba(248, 113, 113, 0.2)' },
        { icon: <BarChart3 size={22} />, label: 'Total Revenue', value: `₹${stats?.totalRevenue}`, color: '#c084fc', glow: 'rgba(192, 132, 252, 0.2)' },
    ];

    return (
        <div style={{ 
            background: 'radial-gradient(circle at top right, #1e1b4b, #0f172a)', 
            minHeight: '100vh',
            color: '#f8fafc',
            fontFamily: "'Plus Jakarta Sans', sans-serif" 
        }}>
            <Navbar />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
                
                .glass-card {
                    background: rgba(30, 41, 59, 0.5);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 24px;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }
                .glass-card:hover {
                    transform: translateY(-5px);
                    border-color: rgba(99, 102, 241, 0.3);
                    box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5);
                }
                .nav-btn {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .nav-btn:hover {
                    filter: brightness(1.2);
                    transform: scale(1.02);
                }
            `}</style>

            <motion.main 
                className="container"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                style={{ maxWidth: 1200, margin: '0 auto', padding: '120px 20px 60px' }}
            >
                {/* Header Section */}
                <motion.div variants={itemVariants} style={{ marginBottom: 60 }}>
                    <div style={{ 
                        display: 'flex', alignItems: 'center', gap: 10, color: '#6366f1', 
                        fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 12
                    }}>
                        <ShieldCheck size={18} /> Administrative Control
                    </div>
                    <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 16 }}>
                        System <span style={{ color: '#6366f1' }}>Intelligence</span>
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: 18, maxWidth: 600 }}>
                        Real-time overview of your parking network's performance and user engagement metrics.
                    </p>
                </motion.div>

                {/* Main Stats Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: 24,
                    marginBottom: 32
                }}>
                    {statCards.map((card, i) => (
                        <motion.div key={i} variants={itemVariants} className="glass-card" style={{ padding: 32 }}>
                            <div style={{
                                width: 56, height: 56, borderRadius: 16,
                                background: card.glow, color: card.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: 24
                            }}>
                                {card.icon}
                            </div>
                            <div style={{ fontSize: 13, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                                {card.label}
                            </div>
                            <div style={{ fontSize: 32, fontWeight: 800 }}>{card.value}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Activity & Quick Actions Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
                    
                    {/* Today's Activity Card */}
                    <motion.div variants={itemVariants} className="glass-card" style={{ padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                            <Activity size={20} color="#6366f1" />
                            <h2 style={{ fontSize: 20, fontWeight: 700 }}>Today's Performance</h2>
                        </div>
                        <div style={{ background: 'rgba(15, 23, 42, 0.4)', borderRadius: 20, padding: 24, border: '1px solid rgba(255,255,255,0.03)' }}>
                            <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>Estimated Revenue</div>
                            <div style={{ fontSize: 40, fontWeight: 800, color: '#fbbf24' }}>
                                ₹{stats?.todayRevenue || 0}
                            </div>
                        </div>
                    </motion.div>

                    {/* Quick Management Actions */}
                    <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <Link to="/admin/users" className="nav-btn" style={{ textDecoration: 'none' }}>
                            <div className="glass-card" style={{ padding: 24, background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(30, 41, 59, 0.5) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                    <div style={{ padding: 12, background: '#6366f1', borderRadius: 12, color: '#fff' }}><Users size={20} /></div>
                                    <div>
                                        <div style={{ fontWeight: 700, color: '#fff' }}>User Directory</div>
                                        <div style={{ fontSize: 12, color: '#94a3b8' }}>Manage roles & permissions</div>
                                    </div>
                                </div>
                                <ArrowRight size={20} color="#6366f1" />
                            </div>
                        </Link>

                        <Link to="/admin/payments" className="nav-btn" style={{ textDecoration: 'none' }}>
                            <div className="glass-card" style={{ padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                    <div style={{ padding: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 12, color: '#94a3b8' }}><CreditCard size={20} /></div>
                                    <div>
                                        <div style={{ fontWeight: 700, color: '#fff' }}>Financial Ledger</div>
                                        <div style={{ fontSize: 12, color: '#94a3b8' }}>Audit transaction history</div>
                                    </div>
                                </div>
                                <ArrowRight size={20} color="#475569" />
                            </div>
                        </Link>
                    </motion.div>

                </div>
            </motion.main>

            <Footer />
        </div>
    );
}