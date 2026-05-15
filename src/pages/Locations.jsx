import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Search, RefreshCw, Sparkles, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// HIGH-CONTRAST NEON THEME
const THEME = {
    bg: '#0F172A',           // Deep Navy/Indigo
    card: 'rgba(30, 41, 59, 0.7)', // Translucent Obsidian
    locationName: '#FFD166', // Bright Sunflower/Peach for Location
    accent: '#72f495',       // Vibrant Pink/Peach for Icons
    neonCyan: '#22D3EE',     // Cyan for availability
    border: 'rgba(255, 255, 255, 0.1)',
    textMuted: '#94A3B8'
};

export default function Locations() {
    const [locations, setLocations] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [city, setCity] = useState('');

    useEffect(() => { fetchLocations(); }, []);

    const fetchLocations = async () => {
        setLoading(true);
        try {
            const res = await api.get('/parking/locations');
            setLocations(res.data.data || []);
            setFiltered(res.data.data || []);
        } catch (err) {
            toast.error('Failed to fetch locations');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let result = locations;
        if (search) {
            result = result.filter(l =>
                l.name.toLowerCase().includes(search.toLowerCase()) ||
                l.address.toLowerCase().includes(search.toLowerCase())
            );
        }
        if (city) {
            result = result.filter(l => l.city.toLowerCase() === city.toLowerCase());
        }
        setFiltered(result);
    }, [search, city, locations]);

    const cities = [...new Set(locations.map(l => l.city))];

    return (
        <div style={{ background: THEME.bg, color: '#fff', minHeight: '100vh', overflowX: 'hidden' }}>
            <Navbar />

            {/* ── DYNAMIC HERO ── */}
            <section style={{ padding: '160px 0 60px', position: 'relative' }}>
                {/* Glowing Background Blur */}
                <div style={{ 
                    position: 'absolute', top: '10%', left: '20%', width: '300px', height: '300px', 
                    background: THEME.accent, filter: 'blur(120px)', opacity: 0.15, pointerEvents: 'none' 
                }} />

                <div className="container">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 style={{ fontSize: 'clamp(40px, 7vw, 70px)', fontWeight: 900, letterSpacing: '-0.05em', marginBottom: 30 }}>
                            Explore <span style={{ color: THEME.accent }}>Hubs.</span>
                        </h1>
                    </motion.div>

                    {/* GLASS SEARCH BAR */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{
                            display: 'flex', gap: '15px', flexWrap: 'wrap',
                            background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '24px',
                            border: `1px solid ${THEME.border}`, backdropFilter: 'blur(10px)'
                        }}
                    >
                        <div style={{ flex: 2, position: 'relative', minWidth: '280px' }}>
                            <Search size={20} style={{ position: 'absolute', left: 15, top: '50%', transform: 'translateY(-50%)', color: THEME.accent }} />
                            <input
                                type="text" placeholder="Search by name or street..."
                                value={search} onChange={(e) => setSearch(e.target.value)}
                                style={{
                                    width: '100%', padding: '15px 15px 15px 50px', background: 'rgba(0,0,0,0.2)',
                                    border: `1px solid ${THEME.border}`, borderRadius: '15px', color: '#fff', outline: 'none'
                                }}
                            />
                        </div>
                        <select
                            value={city} onChange={(e) => setCity(e.target.value)}
                            style={{
                                flex: 1, padding: '15px', background: 'rgba(0,0,0,0.2)', minWidth: '150px',
                                border: `1px solid ${THEME.border}`, borderRadius: '15px', color: '#fff', outline: 'none'
                            }}
                        >
                            <option value="">All Cities</option>
                            {cities.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </motion.div>
                </div>
            </section>

            {/* ── LOCATION GRIDS ── */}
            <section style={{ padding: '40px 0 100px' }}>
                <div className="container">
                    {loading ? (
                        <div style={{ textAlign: 'center' }}><RefreshCw className="spinner" color={THEME.accent} /></div>
                    ) : (
                        <motion.div 
                            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '30px' }}
                            layout
                        >
                            <AnimatePresence>
                                {filtered.map((location, index) => (
                                    <LocationCard key={location.id} location={location} index={index} />
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </div>
            </section>
            <Footer />
        </div>
    );
}

function LocationCard({ location, index }) {
    const occupancyPercent = location.totalSlots > 0
        ? Math.round(((location.totalSlots - location.availableSlots) / location.totalSlots) * 100)
        : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, boxShadow: `0 20px 40px rgba(0,0,0,0.3)` }}
            style={{
                background: THEME.card, borderRadius: '28px', border: `1px solid ${THEME.border}`,
                overflow: 'hidden', backdropFilter: 'blur(5px)', position: 'relative'
            }}
        >
            <Link to={`/locations/${location.id}`} style={{ textDecoration: 'none' }}>
                {/* Visual Top Section */}
                <div style={{ 
                    height: '140px', background: 'linear-gradient(135deg, rgba(244,114,182,0.1), rgba(34,211,238,0.1))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: `1px solid ${THEME.border}`
                }}>
                    <Navigation size={40} color={THEME.accent} style={{ filter: 'drop-shadow(0 0 8px rgba(114, 244, 138, 0.5))' }} />
                    <div style={{ 
                        position: 'absolute', top: 15, right: 15, background: THEME.accent, 
                        color: '#000', padding: '5px 12px', borderRadius: '10px', fontWeight: 900, fontSize: '13px' 
                    }}>
                        ₹{location.basePricePerHour}/hr
                    </div>
                </div>

                <div style={{ padding: '25px' }}>
                    {/* Unique Location Color */}
                    <h3 style={{ color: THEME.locationName, fontSize: '22px', fontWeight: 900, marginBottom: '5px' }}>
                        {location.name}
                    </h3>
                    <p style={{ color: THEME.textMuted, fontSize: '13px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <MapPin size={14} /> {location.address}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 800, color: THEME.textMuted }}>CAPACITY</span>
                        <span style={{ fontSize: '11px', fontWeight: 800, color: THEME.neonCyan }}>{location.availableSlots} SPOTS LEFT</span>
                    </div>

                    {/* Styled Progress Grid */}
                    <div style={{ height: '10px', background: 'rgba(0,0,0,0.3)', borderRadius: '20px', overflow: 'hidden', marginBottom: '25px' }}>
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${occupancyPercent}%` }}
                            style={{ 
                                height: '100%', 
                                background: `linear-gradient(90deg, ${THEME.accent}, ${THEME.neonCyan})`,
                                boxShadow: `0 0 10px ${THEME.accent}80`
                            }} 
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '12px', fontWeight: 700, color: '#fff', opacity: 0.8 }}>
                            {location.is24Hours ? '● Open 24/7' : `Opens: ${location.openingTime}`}
                        </div>
                        <div style={{ 
                            width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: THEME.accent
                        }}>
                            <ArrowRight size={20} />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}