import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Zap, TrendingUp, ArrowRight,
    Calendar, LayoutDashboard, MapPin, ClipboardList, Settings
} from 'lucide-react';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Dashboard() {
    const { user } = useAuthStore();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.role === 'ROLE_ADMIN') {
            fetchAdminStats();
        } else {
            fetchUserStats();
        }
    }, [user]);

    const fetchAdminStats = async () => {
        setLoading(true);
        try {
            const res = await api.get('/admin/dashboard');
            setStats(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchUserStats = async () => {
        setLoading(true);
        try {
            const res = await api.get('/bookings/my');
            const bookings = res.data.data || [];
            setStats({
                totalBookings: bookings.length,
                activeBookings: bookings.filter(b => b.status === 'ACTIVE').length,
                completedBookings: bookings.filter(b => b.status === 'COMPLETED').length,
                totalSpent: bookings.reduce((sum, b) => sum + (b.finalAmount || b.estimatedAmount), 0),
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { 
            opacity: 1, 
            transition: { staggerChildren: 0.1 } 
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div style={{
            background: 'radial-gradient(circle at top left, #1e293b, #0f172a 50%, #020617)',
            minHeight: '100vh',
            color: 'white',
            fontFamily: "'Inter', sans-serif"
        }}>
            <Navbar />

            <section style={{ padding: '100px 20px' }}>
                <div style={{ maxWidth: 1200, margin: 'auto' }}>

                    {/* HEADER */}
                    {/* HEADER */}
<motion.div 
    initial={{ x: -20, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    style={{ 
        marginBottom: 60, 
        display: 'flex', 
        flexWrap: 'wrap', // Added to prevent overlap on small screens
        alignItems: 'center', 
        gap: 20 
    }}
>
    <div style={{
        padding: '12px',
        background: 'rgba(59, 130, 246, 0.1)',
        borderRadius: '12px',
        border: '1px solid rgba(59, 130, 246, 0.2)',
        flexShrink: 0 // Ensures the icon doesn't squash
    }}>
        <LayoutDashboard size={32} className="text-blue-400" />
    </div>
    <div style={{ minWidth: 0, flex: 1 }}> {/* minWidth: 0 is the key fix for flex-text overflow */}
        <h1 style={{
            fontSize: 'clamp(28px, 5vw, 42px)', // Adjusted size slightly
            fontWeight: 900,
            margin: 0,
            background: 'linear-gradient(to right, #fff, #94a3b8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.2,
            overflowWrap: 'break-word' // Ensures long names break instead of overlap
        }}>
            Welcome, {user?.fullName?.split(' ')[0]}
        </h1>
        <p style={{ opacity: 0.5, fontSize: '18px', marginTop: 5 }}>
            {user?.role === 'ROLE_ADMIN'
                ? 'System Overview & Administrative Control'
                : 'Real-time overview of your activity and spending'}
        </p>
    </div>
</motion.div>

                    <AnimatePresence mode="wait">
                        {loading ? (
                            <motion.div 
                                key="loader"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                style={{ textAlign: 'center', padding: 100 }}
                            >
                                <div className="spinner" style={{ 
                                    width: 50, height: 50, 
                                    border: '3px solid rgba(255,255,255,0.1)', 
                                    borderTopColor: '#3b82f6',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite',
                                    margin: 'auto'
                                }} />
                                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="content"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                            >
                                {/* STATS GRID */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                                    gap: 24,
                                    marginBottom: 48
                                }}>
                                    {[
                                        { label: 'Total Bookings', value: stats?.totalBookings, icon: <Calendar />, color: '#60a5fa' },
                                        { label: 'Active Sessions', value: stats?.activeBookings, icon: <Zap />, color: '#fbbf24' },
                                        { label: 'Completed', value: stats?.completedBookings, icon: <TrendingUp />, color: '#34d399' },
                                        { label: 'Total Investment', value: `₹${stats?.totalSpent}`, icon: <Users />, color: '#f87171' },
                                    ].map((item, i) => (
                                        <motion.div 
                                            key={i}
                                            variants={itemVariants}
                                            whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.08)' }}
                                            style={{
                                                padding: 30,
                                                borderRadius: 24,
                                                background: 'rgba(255,255,255,0.03)',
                                                backdropFilter: 'blur(16px)',
                                                border: '1px solid rgba(255,255,255,0.1)',
                                                position: 'relative',
                                                overflow: 'hidden'
                                            }}
                                        >
                                            <div style={{ 
                                                color: item.color, 
                                                marginBottom: 20,
                                                background: `${item.color}15`,
                                                width: 'fit-content',
                                                padding: 10,
                                                borderRadius: 12
                                            }}>
                                                {item.icon}
                                            </div>
                                            <div style={{ fontSize: 14, fontWeight: 500, opacity: 0.5, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                                                {item.label}
                                            </div>
                                            <div style={{ fontSize: 32, fontWeight: 800, marginTop: 8 }}>
                                                {item.value}
                                            </div>
                                            {/* Decorative subtle glow */}
                                            <div style={{
                                                position: 'absolute', top: -20, right: -20, width: 80, height: 80,
                                                background: item.color, filter: 'blur(50px)', opacity: 0.15
                                            }} />
                                        </motion.div>
                                    ))}
                                </div>

                                {/* PRIMARY ACTIONS */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                    gap: 24
                                }}>
                                    <motion.div variants={itemVariants}>
                                        <Link to="/locations" style={{
                                            padding: 32,
                                            borderRadius: 24,
                                            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                                            color: 'white',
                                            textDecoration: 'none',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            boxShadow: '0 20px 40px -15px rgba(59, 130, 246, 0.5)'
                                        }}>
                                            <div>
                                                <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Find Parking</div>
                                                <div style={{ fontSize: 14, opacity: 0.8 }}>Browse premium spots near you</div>
                                            </div>
                                            <div style={{ background: 'rgba(255,255,255,0.2)', padding: 12, borderRadius: '50%' }}>
                                                <MapPin />
                                            </div>
                                        </Link>
                                    </motion.div>

                                    <motion.div variants={itemVariants}>
                                        <Link to="/my-bookings" style={{
                                            padding: 32,
                                            borderRadius: 24,
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            color: 'white',
                                            textDecoration: 'none',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                        }}>
                                            <div>
                                                <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>My Bookings</div>
                                                <div style={{ fontSize: 14, opacity: 0.5 }}>View history & active passes</div>
                                            </div>
                                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: '50%' }}>
                                                <ClipboardList />
                                            </div>
                                        </Link>
                                    </motion.div>
                                </div>

                                {/* OWNER PANEL */}
                                {user?.role === 'ROLE_PARKING_OWNER' && (
                                    <motion.div 
                                        variants={itemVariants}
                                        style={{ 
                                            marginTop: 60,
                                            padding: 40,
                                            borderRadius: 24,
                                            background: 'rgba(255,255,255,0.02)',
                                            border: '1px dashed rgba(255,255,255,0.1)'
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div>
                                                <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Owner Management</h3>
                                                <p style={{ opacity: 0.5 }}>Control your parking assets and view revenue</p>
                                            </div>
                                            <Link to="/owner/locations" style={{
                                                padding: '16px 32px',
                                                borderRadius: 14,
                                                background: '#fff',
                                                color: '#000',
                                                fontWeight: 700,
                                                textDecoration: 'none',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 10
                                            }}>
                                                <Settings size={18} /> Manage Locations
                                            </Link>
                                        </div>
                                    </motion.div>
                                )}

                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            <Footer />
        </div>
    );
}