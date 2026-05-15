import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Loader2, ArrowUpRight, SearchX, Car } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');

    useEffect(() => {
        fetchMyBookings();
    }, []);

    const fetchMyBookings = async () => {
        setLoading(true);
        try {
            const res = await api.get('/bookings/my');
            const data = res.data.data || [];
            setBookings(data);
            filterBookings(data, 'all');
        } catch (err) {
            toast.error('Failed to fetch bookings');
        } finally {
            setLoading(false);
        }
    };

    const filterBookings = (allBookings, tab) => {
        if (tab === 'all') {
            setFiltered(allBookings);
        } else {
            setFiltered(allBookings.filter(b => b.status === tab));
        }
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        filterBookings(bookings, tab);
    };

    const statusStyles = {
        PENDING: { color: '#ffbd2e', border: 'rgba(255, 189, 46, 0.3)', glow: 'rgba(255, 189, 46, 0.1)' },
        CONFIRMED: { color: '#00d2ff', border: 'rgba(0, 210, 255, 0.3)', glow: 'rgba(0, 210, 255, 0.1)' },
        ACTIVE: { color: '#00ff87', border: 'rgba(0, 255, 135, 0.3)', glow: 'rgba(0, 255, 135, 0.1)' },
        COMPLETED: { color: '#a29bfe', border: 'rgba(162, 155, 254, 0.3)', glow: 'rgba(162, 155, 254, 0.1)' },
        CANCELLED: { color: '#ff7675', border: 'rgba(255, 118, 117, 0.3)', glow: 'rgba(255, 118, 117, 0.1)' },
        EXPIRED: { color: '#94a3b8', border: 'rgba(148, 163, 184, 0.3)', glow: 'rgba(148, 163, 184, 0.1)' },
    };

    const tabs = [
        { key: 'all', label: 'All Activity' },
        { key: 'PENDING', label: 'Pending' },
        { key: 'CONFIRMED', label: 'Confirmed' },
        { key: 'ACTIVE', label: 'Active' },
        { key: 'COMPLETED', label: 'Completed' },
        { key: 'CANCELLED', label: 'Cancelled' },
    ];

    return (
        <div style={{ 
            background: '#0f172a', 
            minHeight: '100vh', 
            color: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: '"Plus Jakarta Sans", sans-serif' 
        }}>
            <Navbar />

            {/* Fixed Overlap: padding-top ensures content starts below Navbar */}
            <main style={{ flex: 1, padding: '140px 0 100px 0', position: 'relative' }}>
                
                <div className="container" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                    
                    <div style={{ marginBottom: 50 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20 }}>
                            <div>
                                <span style={{ color: '#f59e0b', fontWeight: 800, fontSize: 12, textTransform: 'uppercase', letterSpacing: 2 }}>Member Portal</span>
                                <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, marginTop: 8, letterSpacing: '-0.04em' }}>Your Journeys</h1>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 24px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)' }}>
                                <span style={{ color: '#94a3b8', fontSize: 14 }}>Total Bookings: </span>
                                <span style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>{bookings.length}</span>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div style={{
                        display: 'flex',
                        gap: 10,
                        marginBottom: 40,
                        padding: '6px',
                        background: 'rgba(30, 41, 59, 0.5)',
                        borderRadius: '16px',
                        width: 'fit-content',
                        border: '1px solid rgba(255,255,255,0.05)',
                        overflowX: 'auto',
                        maxWidth: '100%'
                    }}>
                        {tabs.map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => handleTabChange(tab.key)}
                                style={{
                                    padding: '12px 24px',
                                    borderRadius: '12px',
                                    border: 'none',
                                    fontSize: 14,
                                    fontWeight: 600,
                                    whiteSpace: 'nowrap',
                                    cursor: 'pointer',
                                    transition: '0.3s',
                                    background: activeTab === tab.key ? '#f59e0b' : 'transparent',
                                    color: activeTab === tab.key ? '#000' : '#94a3b8',
                                }}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '100px 0' }}>
                            <Loader2 className="spinner" size={48} color="#f59e0b" />
                        </div>
                    ) : filtered.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '80px 40px', background: 'rgba(255,255,255,0.02)', borderRadius: 30, border: '1px dashed rgba(255,255,255,0.1)' }}>
                            <SearchX size={64} color="#64748b" style={{ marginBottom: 20 }} />
                            <h3 style={{ fontSize: 24, fontWeight: 700 }}>No activity found</h3>
                            <p style={{ color: '#94a3b8' }}>Try switching tabs to see other bookings.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 30 }}>
                            {filtered.map(booking => (
                                <Link key={booking.id} to={`/bookings/${booking.id}`} style={{ textDecoration: 'none' }}>
                                    <div className="booking-card" style={{
                                        background: 'rgba(30, 41, 59, 0.7)',
                                        border: '1px solid rgba(255,255,255,0.08)',
                                        borderRadius: 28,
                                        padding: 28,
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                        {/* Status Badge */}
                                        <div style={{
                                            position: 'absolute', top: 24, right: 24,
                                            padding: '6px 14px', borderRadius: 10, fontSize: 10, fontWeight: 800,
                                            background: statusStyles[booking.status]?.glow || 'rgba(255,255,255,0.05)',
                                            color: statusStyles[booking.status]?.color || '#fff',
                                            border: `1px solid ${statusStyles[booking.status]?.border || 'rgba(255,255,255,0.1)'}`,
                                            textTransform: 'uppercase'
                                        }}>
                                            {booking.status}
                                        </div>

                                        <div style={{ marginBottom: 32 }}>
                                            <div style={{ 
                                                width: 50, height: 50, borderRadius: 14, background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20
                                            }}>
                                                <MapPin size={24} color="#fff" />
                                            </div>

                                            {/* ATTRACTIVE LOCATION FALLBACK */}
                                            {booking.parkingSlot?.parkingLocation?.name ? (
                                                <h3 style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
                                                    {booking.parkingSlot.parkingLocation.name}
                                                </h3>
                                            ) : (
                                                <div style={{ marginBottom: 12 }}>
                                                    <h3 className="premium-text" style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>
                                                        Premium Reserve Spot
                                                    </h3>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                                        <Car size={16} className="moving-car" color="#f59e0b" />
                                                        <span style={{ fontSize: 12, color: '#f59e0b', fontWeight: 600 }}>Locating best route...</span>
                                                    </div>
                                                </div>
                                            )}

                                            <p style={{ color: '#94a3b8', fontSize: 14 }}>
                                                Slot <span style={{ color: '#f59e0b', fontWeight: 700 }}>{booking.parkingSlot?.slotNumber || 'VIP'}</span> • ID: {booking.bookingReference?.slice(-6) || 'N/A'}
                                            </p>
                                        </div>

                                        <div style={{ background: 'rgba(15, 23, 42, 0.4)', borderRadius: 20, padding: 20, marginBottom: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                            <div>
                                                <p style={{ fontSize: 10, color: '#64748b', fontWeight: 800, textTransform: 'uppercase', marginBottom: 8 }}>Date</p>
                                                <div style={{ fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                                                    <Calendar size={14} color="#f59e0b" />
                                                    {new Date(booking.startTime).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                                </div>
                                            </div>
                                            <div>
                                                <p style={{ fontSize: 10, color: '#64748b', fontWeight: 800, textTransform: 'uppercase', marginBottom: 8 }}>Amount</p>
                                                <div style={{ fontSize: 18, fontWeight: 800, color: '#00ff87' }}>
                                                    ₹{booking.finalAmount || booking.estimatedAmount}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="view-details" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#f59e0b', fontWeight: 700, fontSize: 14 }}>
                                            View Details <ArrowUpRight size={18} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            <Footer />

            <style>{`
                .booking-card { transition: all 0.4s ease; }
                .booking-card:hover {
                    transform: translateY(-10px);
                    border-color: rgba(245, 158, 11, 0.4);
                    background: rgba(30, 41, 59, 0.9);
                    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
                }
                .spinner { animation: spin 1s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                
                .premium-text {
                    background: linear-gradient(90deg, #fff, #f59e0b, #fff);
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: shine 3s linear infinite;
                }

                .moving-car {
                    animation: carMove 2s ease-in-out infinite;
                }

                @keyframes carMove {
                    0%, 100% { transform: translateX(0); opacity: 0.5; }
                    50% { transform: translateX(10px); opacity: 1; }
                }

                @keyframes shine {
                    to { background-position: 200% center; }
                }
            `}</style>
        </div>
    );
}