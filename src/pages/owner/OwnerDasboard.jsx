import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MapPin, Zap, Users, TrendingUp, ArrowRight, PlusCircle, LayoutDashboard, 
    BarChart3, Box, Activity
} from 'lucide-react';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function OwnerDashboard() {
    const [stats, setStats] = useState(null);
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOwnerData();
    }, []);

    const fetchOwnerData = async () => {
        setLoading(true);
        try {
            const locRes = await api.get('/parking/locations');
            const data = locRes.data.data || [];
            setLocations(data);

            const totalSlots = data.reduce((sum, l) => sum + (l.totalSlots || 0), 0);
            const availableSlots = data.reduce((sum, l) => sum + (l.availableSlots || 0), 0);

            setStats({
                totalLocations: data.length,
                totalSlots,
                availableSlots,
                occupiedSlots: totalSlots - availableSlots,
            });
        } catch (err) {
            console.error('Failed to fetch data', err);
        } finally {
            setLoading(false);
        }
    };

    const containerVars = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVars = {
        hidden: { y: 25, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
    };

    if (loading) {
        return (
            <div style={{ background: '#0a0a0f', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Navbar />
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="premium-loader" /> 
                </div>
            </div>
        );
    }

    return (
        <div style={{ 
            background: 'radial-gradient(circle at 0% 0%, #1e1b4b 0%, #0f172a 100%)', 
            minHeight: '100vh',
            color: '#f8fafc',
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif"
        }}>
            <Navbar />

            <style>{`
                .premium-loader {
                    width: 60px; height: 60px;
                    border: 4px solid rgba(99, 102, 241, 0.1);
                    border-top-color: #6366f1;
                    border-radius: 50%;
                    animation: spin 1s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite;
                }
                @keyframes spin { to { transform: rotate(360deg); } }
                
                .glass-card {
                    background: rgba(30, 41, 59, 0.4);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .glass-card:hover {
                    background: rgba(30, 41, 59, 0.6);
                    border-color: rgba(99, 102, 241, 0.4);
                    transform: translateY(-5px);
                    box-shadow: 0 20px 40px -15px rgba(0,0,0,0.5);
                }
                .action-button:hover {
                    transform: scale(1.03);
                    box-shadow: 0 0 20px rgba(99, 102, 241, 0.4);
                }
            `}</style>

            <motion.main 
                initial="hidden"
                animate="visible"
                variants={containerVars}
                style={{ padding: '120px 20px 60px', maxWidth: 1240, margin: '0 auto' }}
            >
                {/* Dashboard Header */}
                <motion.div variants={itemVars} style={{ marginBottom: 50, textAlign: 'left' }}>
                    <div style={{ 
                        display: 'flex', alignItems: 'center', gap: 10, color: '#818cf8', 
                        fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: 15
                    }}>
                        <BarChart3 size={18} />
                        Live Command Center
                    </div>
                    <h1 style={{
                        fontSize: 'clamp(36px, 6vw, 52px)', fontWeight: 800, letterSpacing: '-0.03em',
                        background: 'linear-gradient(to bottom, #fff 40%, #94a3b8 100%)',lineHeight:1.2,
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 15
                    }}>
                        Fleet Intelligence
                    </h1>
                    <p style={{ color: '#94a3b8', fontSize: 18, maxWidth: 600, lineHeight: 1.6 }}>
                        Track revenue flow, capacity utilization, and asset health from a single high-fidelity interface.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: 24,
                    marginBottom: 60,
                }}>
                    {[
                        { label: 'Network Nodes', value: stats?.totalLocations, icon: <Box size={22} />, color: '#6366f1' },
                        { label: 'Total Capacity', value: stats?.totalSlots, icon: <Zap size={22} />, color: '#f59e0b' },
                        { label: 'Available Now', value: stats?.availableSlots, icon: <Activity size={22} />, color: '#10b981' },
                        { label: 'Current Load', value: stats?.occupiedSlots, icon: <TrendingUp size={22} />, color: '#ef4444' },
                    ].map((card, i) => (
                        <motion.div 
                            key={i}
                            variants={itemVars}
                            className="glass-card"
                            style={{
                                borderRadius: 28,
                                padding: 32,
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            <div style={{
                                width: 52, height: 52, borderRadius: 16,
                                background: `${card.color}15`, color: card.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: 24
                            }}>
                                {card.icon}
                            </div>
                            <div style={{ fontSize: 12, color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                                {card.label}
                            </div>
                            <div style={{ fontSize: 36, fontWeight: 800, color: '#fff' }}>{card.value}</div>
                            
                            {/* Decorative Corner Glow */}
                            <div style={{ 
                                position: 'absolute', top: -30, right: -30, 
                                width: 100, height: 100, background: card.color, 
                                filter: 'blur(60px)', opacity: 0.1 
                            }} />
                        </motion.div>
                    ))}
                </div>

                {/* Properties Section Control */}
                <motion.div variants={itemVars} style={{ 
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                    marginBottom: 32, borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: 24
                }}>
                    <div>
                        <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.01em' }}>Managed Assets</h2>
                        <p style={{ color: '#64748b', marginTop: 4 }}>Inventory of your operational parking zones</p>
                    </div>
                    <Link to="/owner/locations" className="action-button" style={{
                        display: 'flex', alignItems: 'center', gap: 10, padding: '14px 28px',
                        background: 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)',
                        borderRadius: 16, color: '#fff', textDecoration: 'none',
                        fontWeight: 700, fontSize: 14, transition: '0.3s'
                    }}>
                        <PlusCircle size={20} />
                        Provision New Site
                    </Link>
                </motion.div>

                {/* Locations Grid */}
                <AnimatePresence>
                    {locations.length === 0 ? (
                        <motion.div 
                            variants={itemVars}
                            style={{
                                background: 'rgba(255,255,255,0.02)', borderRadius: 32,
                                padding: '100px 20px', textAlign: 'center',
                                border: '2px dashed rgba(255,255,255,0.05)'
                            }}
                        >
                            <MapPin size={60} style={{ margin: '0 auto 25px', color: '#334155' }} />
                            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>System Idle</h3>
                            <p style={{ color: '#64748b', maxWidth: 400, margin: '0 auto 30px' }}>
                                No active locations detected in your network. Deploy your first site to start generating revenue.
                            </p>
                        </motion.div>
                    ) : (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                            gap: 24,
                        }}>
                            {locations.map(location => (
                                <motion.div 
                                    key={location.id}
                                    variants={itemVars}
                                    className="glass-card"
                                    style={{
                                        borderRadius: 32,
                                        padding: 30,
                                        display: 'flex',
                                        flexDirection: 'column'
                                    }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                                        <div>
                                            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8, color: '#fff' }}>{location.name}</h3>
                                            <div style={{ 
                                                fontSize: 14, color: '#94a3b8', 
                                                display: 'flex', alignItems: 'center', gap: 6
                                            }}>
                                                <MapPin size={16} color="#6366f1" /> {location.city}
                                            </div>
                                        </div>
                                        <div style={{ 
                                            background: 'rgba(16, 185, 129, 0.1)', color: '#10b981',
                                            padding: '6px 12px', borderRadius: '10px', height: 'fit-content',
                                            fontSize: 12, fontWeight: 700, textTransform: 'uppercase'
                                        }}>
                                            Active
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'grid', gridTemplateColumns: '1fr 1fr',
                                        background: 'rgba(15, 23, 42, 0.6)',
                                        borderRadius: 24, padding: 20, marginBottom: 28, gap: 15
                                    }}>
                                        <div>
                                            <div style={{ fontSize: 10, color: '#64748b', fontWeight: 800, textTransform: 'uppercase', marginBottom: 6 }}>Utilization</div>
                                            <div style={{ fontSize: 20, fontWeight: 800 }}>
                                                {location.availableSlots} <span style={{ fontSize: 14, color: '#475569', fontWeight: 500 }}>/ {location.totalSlots}</span>
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right', borderLeft: '1px solid rgba(255,255,255,0.05)', paddingLeft: 15 }}>
                                            <div style={{ fontSize: 10, color: '#64748b', fontWeight: 800, textTransform: 'uppercase', marginBottom: 6 }}>Yield / Hr</div>
                                            <div style={{ fontSize: 20, fontWeight: 800, color: '#f59e0b' }}>₹{location.basePricePerHour}</div>
                                        </div>
                                    </div>

                                    <Link 
                                        to={`/owner/locations/${location.id}/slots`} 
                                        style={{
                                            marginTop: 'auto', padding: '16px', borderRadius: '18px',
                                            background: 'rgba(255, 255, 255, 0.05)', color: '#fff',
                                            textAlign: 'center', textDecoration: 'none', fontWeight: 700,
                                            fontSize: 15, transition: '0.3s', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center', gap: 10,
                                            border: '1px solid rgba(255,255,255,0.05)'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                                        }}
                                    >
                                        Manage Slots <ArrowRight size={18} />
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </AnimatePresence>
            </motion.main>

            <Footer />
        </div>
    );
}