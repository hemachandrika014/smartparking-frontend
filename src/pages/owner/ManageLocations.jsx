import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, MapPin, Clock, IndianRupee, X, Zap, Globe, Navigation, Activity } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';

// Enhanced Custom Input with colorful focus states
const CustomInput = ({ label, register, error, type = "text", step = "any", placeholder = "" }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
        <label style={{ fontSize: '12px', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {label}
        </label>
        <input
            type={type}
            step={step}
            placeholder={placeholder}
            {...register}
            className="custom-input-hover"
            style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '14px 18px',
                background: 'rgba(30, 41, 59, 0.5)',
                border: error ? '2px solid #f43f5e' : '1px solid rgba(255,255,255,0.1)',
                borderRadius: '14px',
                color: '#fff',
                outline: 'none',
                fontSize: '15px',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
            }}
        />
        {error && <span style={{ color: '#f43f5e', fontSize: '11px', fontWeight: 500 }}>This field is required</span>}
    </div>
);

export default function ManageLocations() {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm({
        defaultValues: { peakHourMultiplier: 1.5, is24Hours: false }
    });

    const is24HoursChecked = watch("is24Hours");

    useEffect(() => {
        fetchLocations();
    }, []);

    const fetchLocations = async () => {
        setLoading(true);
        try {
            const res = await api.get('/parking/locations');
            setLocations(res.data.data || []);
        } catch (err) {
            toast.error('Failed to fetch locations');
        } finally {
            setLoading(false);
        }
    };

    const deleteLocation = async (id) => {
        if(!window.confirm("Are you sure you want to remove this location?")) return;
        try {
            await api.delete(`/parking/locations/${id}`);
            toast.success("Location decommissioned");
            fetchLocations();
        } catch (err) {
            toast.error("Could not delete location");
        }
    };

    const onSubmit = async (data) => {
        setSubmitting(true);
        try {
            const payload = {
                ...data,
                latitude: parseFloat(data.latitude),
                longitude: parseFloat(data.longitude),
                basePricePerHour: parseFloat(data.basePricePerHour),
                peakHourMultiplier: parseFloat(data.peakHourMultiplier),
                is24Hours: data.is24Hours === "true" || data.is24Hours === true
            };
            await api.post('/parking/locations', payload);
            toast.success('Location Created!');
            reset();
            setShowForm(false);
            fetchLocations();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create location');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{ 
            background: 'radial-gradient(circle at top right, #1e1b4b, #0f172a)', 
            minHeight: '100vh', 
            color: '#f8fafc',
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif"
        }}>
            <Navbar />
            
            <style>{`
                .custom-input-hover:focus { border-color: #6366f1 !important; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2); background: rgba(30, 41, 59, 0.8) !important; }
                .location-card:hover { transform: translateY(-8px); border-color: rgba(99, 102, 241, 0.4) !important; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3); }
                .gradient-text { background: linear-gradient(to right, #818cf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
            `}</style>

            <main style={{ padding: '120px 20px 60px', maxWidth: '1200px', margin: '0 auto' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
                    <div>
                        <h1 style={{ fontSize: '42px', fontWeight: 800,lineHeight:1.2, letterSpacing: '-0.02em' }} className="gradient-text">
                            Infrastructure
                        </h1>
                        <p style={{ color: '#94a3b8', fontSize: '18px', fontWeight: 500 }}>Manage and deploy your parking zones</p>
                    </div>
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowForm(!showForm)} 
                        style={{ 
                            background: showForm ? '#f43f5e' : 'linear-gradient(135deg, #6366f1 0%, #4338ca 100%)', 
                            color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '16px', 
                            fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', 
                            gap: '10px', boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)' 
                        }}>
                        {showForm ? <X size={20} /> : <Plus size={20} />} 
                        {showForm ? 'Cancel Operation' : 'New Location'}
                    </motion.button>
                </header>

                <AnimatePresence>
                    {showForm && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }} 
                            animate={{ opacity: 1, scale: 1 }} 
                            exit={{ opacity: 0, scale: 0.95 }}
                            style={{ 
                                background: 'rgba(30, 41, 59, 0.7)', 
                                padding: '40px', borderRadius: '32px', marginBottom: '50px', 
                                border: '1px solid rgba(255,255,255,0.1)',
                                backdropFilter: 'blur(20px)'
                            }}>
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
                                    
                                    {/* SECTION 1 */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                        <h3 style={{ fontSize: '14px', color: '#6366f1', fontWeight: 800, textTransform: 'uppercase' }}>General Identity</h3>
                                        <CustomInput label="Venue Name" register={register('name', { required: true })} error={errors.name} placeholder="Grand Central Plaza" />
                                        <CustomInput label="Street Address" register={register('address', { required: true })} error={errors.address} />
                                        <div style={{ display: 'flex', gap: '20px' }}>
                                            <CustomInput label="City" register={register('city', { required: true })} error={errors.city} />
                                            <CustomInput label="State" register={register('state', { required: true })} error={errors.state} />
                                        </div>
                                    </div>

                                    {/* SECTION 2 */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                        <h3 style={{ fontSize: '14px', color: '#c084fc', fontWeight: 800, textTransform: 'uppercase' }}>Financials & Geo</h3>
                                        <div style={{ display: 'flex', gap: '20px' }}>
                                            <CustomInput label="Lat" type="number" step="0.000001" register={register('latitude', { required: true })} error={errors.latitude} />
                                            <CustomInput label="Long" type="number" step="0.000001" register={register('longitude', { required: true })} error={errors.longitude} />
                                        </div>
                                        <div style={{ display: 'flex', gap: '20px' }}>
                                            <CustomInput label="Base / Hr" type="number" register={register('basePricePerHour', { required: true })} error={errors.basePricePerHour} />
                                            <CustomInput label="Multiplier" type="number" step="0.1" register={register('peakHourMultiplier', { required: true })} error={errors.peakHourMultiplier} />
                                        </div>
                                    </div>

                                    {/* SECTION 3 */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                        <h3 style={{ fontSize: '14px', color: '#2dd4bf', fontWeight: 800, textTransform: 'uppercase' }}>Availability</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            <label style={{ fontSize: '12px', fontWeight: 700, color: '#818cf8' }}>OPERATIONAL WINDOW</label>
                                            <div style={{ display: 'flex', gap: '12px' }}>
                                                {[{l: "Always Open", v: true}, {l: "Timed", v: false}].map(opt => (
                                                    <label key={opt.l} style={{ 
                                                        flex: 1, padding: '14px', background: 'rgba(15,23,42,0.4)', 
                                                        borderRadius: '12px', cursor: 'pointer', display: 'flex', 
                                                        alignItems: 'center', gap: '10px', fontSize: '14px',
                                                        border: '1px solid rgba(255,255,255,0.05)'
                                                    }}>
                                                        <input type="radio" value={opt.v} {...register('is24Hours')} style={{ accentColor: '#6366f1' }} /> {opt.l}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                        {(!is24HoursChecked || is24HoursChecked === "false") && (
                                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '20px' }}>
                                                <CustomInput label="Opens" type="time" register={register('openingTime')} />
                                                <CustomInput label="Closes" type="time" register={register('closingTime')} />
                                            </motion.div>
                                        )}
                                        <CustomInput label="Notes" register={register('description')} placeholder="Special entry instructions..." />
                                    </div>
                                </div>

                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit" 
                                    disabled={submitting} 
                                    style={{ 
                                        width: '100%', marginTop: '40px', padding: '18px', borderRadius: '18px', 
                                        background: 'linear-gradient(90deg, #6366f1, #a855f7)', color: '#fff', 
                                        border: 'none', fontWeight: 800, cursor: 'pointer', fontSize: '16px',
                                        boxShadow: '0 20px 25px -5px rgba(124, 58, 237, 0.3)'
                                    }}>
                                    {submitting ? 'Connecting to Grid...' : 'Deploy Infrastructure'}
                                </motion.button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '30px' }}>
                    {locations.map((loc) => (
                        <motion.div 
                            layout
                            key={loc.id} 
                            className="location-card"
                            style={{ 
                                background: '#1e293b', padding: '30px', borderRadius: '28px', 
                                border: '1px solid rgba(255,255,255,0.08)', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                position: 'relative', overflow: 'hidden'
                            }}>
                            {/* Decorative background element */}
                            <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, background: 'rgba(99, 102, 241, 0.05)', borderRadius: '50%' }} />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ background: 'rgba(99, 102, 241, 0.15)', padding: '12px', borderRadius: '14px' }}>
                                    <MapPin color="#818cf8" size={24} />
                                </div>
                                <button onClick={() => deleteLocation(loc.id)} style={{ background: 'rgba(244, 63, 94, 0.1)', border: 'none', color: '#f43f5e', cursor: 'pointer', padding: '8px', borderRadius: '10px' }}><Trash2 size={18} /></button>
                            </div>

                            <h3 style={{ fontSize: '22px', fontWeight: 800, marginTop: '20px', color: '#fff' }}>{loc.name}</h3>
                            <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.6', marginTop: '8px', minHeight: '44px' }}>
                                {loc.address}, {loc.city}
                            </p>
                            
                            <div style={{ 
                                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '25px',
                                padding: '20px', background: 'rgba(15, 23, 42, 0.4)', borderRadius: '20px'
                            }}>
                                <div style={{ fontSize: '14px', fontWeight: 600, color: '#2dd4bf', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <IndianRupee size={16} /> {loc.basePricePerHour}/hr
                                </div>
                                <div style={{ fontSize: '14px', fontWeight: 600, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Zap size={16} /> x{loc.peakHourMultiplier}
                                </div>
                                <div style={{ fontSize: '14px', fontWeight: 600, color: '#818cf8', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Clock size={16} /> {loc.is24Hours ? 'Open 24/7' : loc.openingTime}
                                </div>
                                <div style={{ fontSize: '14px', fontWeight: 600, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Navigation size={16} /> Active
                                </div>
                            </div>

                            <Link 
                                to={`/owner/locations/${loc.id}/slots`} 
                                style={{ 
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                    marginTop: '25px', padding: '16px', background: '#334155', color: '#fff', 
                                    borderRadius: '16px', textDecoration: 'none', fontSize: '15px', fontWeight: 700,
                                    transition: 'background 0.3s'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.background = '#475569'}
                                onMouseOut={(e) => e.currentTarget.style.background = '#334155'}
                            >
                                <Activity size={18} /> Manage Slots
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
}

