import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    MapPin, Clock, Zap, Shield, CreditCard,
    ChevronRight, AlertCircle, Loader, Calendar, Check, Car
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const styles = `
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in { animation: fadeInUp 0.6s ease-out forwards; }

.glass-card {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 24px;
}

.slot-btn {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slot-btn:hover:not(:disabled) {
    transform: scale(1.1) translateY(-2px);
}

.detail-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 40px;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 40px;
}

/* Responsive Fixes based on Screenshot 2026-05-09 210110.jpg */
@media (max-width: 1024px) {
    .detail-grid {
        grid-template-columns: 1fr;
        gap: 24px;
    }
    
    .booking-sidebar {
        position: static !important;
        padding: 24px !important; /* Fixed tight padding */
    }
}

@media (max-width: 640px) {
    .stats-grid {
        grid-template-columns: 1fr;
        gap: 12px;
    }
    
    .location-title {
        font-size: 28px !important;
    }

    .input-flex-container {
        flex-direction: column !important;
        gap: 16px !important;
    }
}

.container {
    width: 92%;
    max-width: 1200px;
    margin: 0 auto;
}

.spinner {
    width: 50px;
    height: 50px;
    border: 3px solid rgba(255,255,255,0.1);
    border-top: 3px solid #a855f7;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
`;

export default function LocationDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuthStore();
    const [location, setLocation] = useState(null);
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const { register, handleSubmit, watch, formState: { errors } } = useForm();

    const vehicleType = watch('vehicleType', 'FOUR_WHEELER');
    const startTime = watch('startTime');
    const endTime = watch('endTime');

    useEffect(() => {
        fetchLocationAndSlots();
    }, [id, vehicleType]);

    const fetchLocationAndSlots = async () => {
        setLoading(true);
        try {
            const locRes = await api.get(`/parking/locations/${id}`);
            setLocation(locRes.data.data);

            const slotsRes = await api.get(
                `/parking/locations/${id}/slots/available?vehicleType=${vehicleType}`
            );
            setSlots(slotsRes.data.data || []);
        } catch (err) {
            toast.error('Failed to load location');
            navigate('/locations');
        } finally {
            setLoading(false);
        }
    };

    const calculatePrice = () => {
        if (!startTime || !endTime) return 0;
        const start = new Date(startTime);
        const end = new Date(endTime);
        const hours = Math.ceil((end - start) / (1000 * 60 * 60));
        if (hours < 1) return location.basePricePerHour;

        const isPeakHour = start.getHours() >= 10 && start.getHours() < 18;
        const rate = isPeakHour
            ? location.basePricePerHour * location.peakHourMultiplier
            : location.basePricePerHour;

        return Math.round(rate * hours * 100) / 100;
    };

    const onSubmit = async (data) => {
        if (!selectedSlot) {
            toast.error('Please select a parking slot');
            return;
        }
        if (!isAuthenticated) {
            toast.error('Please login to book');
            navigate('/login');
            return;
        }

        setBooking(true);
        try {
            const res = await api.post('/bookings', {
                parkingLocationId: parseInt(id),
                parkingSlotId: selectedSlot.id,
                vehicleType: data.vehicleType,
                startTime: new Date(data.startTime).toISOString(),
                endTime: new Date(data.endTime).toISOString(),
            });

            toast.success('Booking created! Proceed to payment');
            navigate(`/bookings/${res.data.data.id}`);
        } catch (err) {
            const msg = err.response?.data?.message || 'Booking failed';
            toast.error(msg);
        } finally {
            setBooking(false);
        }
    };

    if (loading) {
        return (
            <div style={{ background: '#0a0a0a', minHeight: '100vh', color: 'white' }}>
                <Navbar />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
                    <div className="spinner" />
                </div>
            </div>
        );
    }

    return (
        <div style={{ background: '#0a0a0a', minHeight: '100vh', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
            <style>{styles}</style>
            <Navbar />

            <section style={{ padding: '40px 0' }}>
                <div className="container animate-fade-in">
                    <div className="detail-grid">
                        
                        {/* LEFT COLUMN */}
                        <div>
                            <div style={{ marginBottom: 32 }}>
                                <span style={{ 
                                    background: 'linear-gradient(90deg, #a855f7, #ec4899)',
                                    padding: '6px 12px',
                                    borderRadius: 100,
                                    fontSize: 11,
                                    fontWeight: 700,
                                    letterSpacing: 1
                                }}>
                                    ✨ SMART PREVIEW
                                </span>
                                <h1 className="location-title" style={{ fontSize: 48, fontWeight: 800, margin: '16px 0 8px 0', letterSpacing: '-0.03em' }}>
                                    {location.name}
                                </h1>
                                <p style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 8, fontSize: 16 }}>
                                    <MapPin size={18} color="#a855f7" /> {location.address}, {location.city}
                                </p>
                            </div>

                            <div className="stats-grid">
                                {[
                                    { label: 'Available', value: location.availableSlots, sub: `of ${location.totalSlots} bays`, color: '#22c55e' },
                                    { label: 'Base Rate', value: `₹${location.basePricePerHour}`, sub: `${location.peakHourMultiplier}x Peak`, color: '#f59e0b' },
                                    { label: 'Operational', value: location.is24Hours ? '24/7' : 'Day Shift', sub: location.openingTime, color: '#3b82f6' }
                                ].map((stat, i) => (
                                    <div key={i} className="glass-card" style={{ padding: 20, textAlign: 'center' }}>
                                        <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase' }}>{stat.label}</div>
                                        <div style={{ fontSize: 28, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                                        <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>{stat.sub}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="glass-card" style={{ padding: 'clamp(16px, 5vw, 32px)', marginBottom: 40 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 10 }}>
                                    <h3 style={{ fontSize: 20, fontWeight: 700 }}>Select Your Parking Bay</h3>
                                    <div style={{ display: 'flex', gap: 15, fontSize: 12 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <div style={{ width: 10, height: 10, background: '#22c55e', borderRadius: '50%' }} /> Available
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                            <div style={{ width: 10, height: 10, background: '#f59e0b', borderRadius: '50%' }} /> Selected
                                        </div>
                                    </div>
                                </div>

                                <div style={{ 
                                    display: 'grid', 
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(65px, 1fr))', 
                                    gap: 12,
                                    background: 'rgba(0,0,0,0.2)',
                                    padding: '20px',
                                    borderRadius: 20
                                }}>
                                    {slots.map(slot => (
                                        <button
                                            key={slot.id}
                                            onClick={() => setSelectedSlot(slot)}
                                            className="slot-btn"
                                            style={{
                                                aspectRatio: '1/1',
                                                background: selectedSlot?.id === slot.id ? '#f59e0b' : 'rgba(34, 197, 94, 0.1)',
                                                color: selectedSlot?.id === slot.id ? '#000' : '#22c55e',
                                                border: `2px solid ${selectedSlot?.id === slot.id ? '#f59e0b' : 'rgba(34, 197, 94, 0.3)'}`,
                                                borderRadius: 12,
                                                fontWeight: 800,
                                                cursor: 'pointer',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: 4
                                            }}
                                        >
                                            <Car size={14} />
                                            <span style={{ fontSize: 12 }}>{slot.slotNumber}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN - BOOKING FORM */}
                        <div>
                            <div className="glass-card booking-sidebar" style={{ 
                                padding: '32px', 
                                position: 'sticky', 
                                top: 100, 
                                border: '1px solid rgba(168, 85, 247, 0.3)',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                            }}>
                                <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Secure Booking</h2>
                                <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: 24 }}>Finalize your reservation details below.</p>

                                <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: '#cbd5e1' }}>Vehicle Category</label>
                                        <select
                                            style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '12px', borderRadius: 12, color: 'white' }}
                                            {...register('vehicleType', { required: true })}
                                        >
                                            <option value="FOUR_WHEELER">🚗 4 Wheeler</option>
                                            <option value="TWO_WHEELER">🏍️ 2 Wheeler</option>
                                            <option value="EV_FOUR_WHEELER">⚡ EV 4 Wheeler</option>
                                        </select>
                                    </div>

                                    <div className="input-flex-container" style={{ display: 'flex', gap: 12 }}>
                                        <div style={{ flex: 1 }}>
                                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 8, color: '#cbd5e1' }}>Entry</label>
                                            <input
                                                type="datetime-local"
                                                style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '10px', borderRadius: 10, color: 'white', fontSize: 12 }}
                                                {...register('startTime', { required: true })}
                                            />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 8, color: '#cbd5e1' }}>Exit</label>
                                            <input
                                                type="datetime-local"
                                                style={{ width: '100%', background: '#1a1a1a', border: '1px solid #333', padding: '10px', borderRadius: 10, color: 'white', fontSize: 12 }}
                                                {...register('endTime', { required: true })}
                                            />
                                        </div>
                                    </div>

                                    {selectedSlot && (
                                        <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: 16, borderRadius: 16, border: '1px dashed #f59e0b', textAlign: 'center' }}>
                                            <span style={{ fontSize: 12, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: 1 }}>Target Slot</span>
                                            <div style={{ fontSize: 24, fontWeight: 900, color: '#f59e0b' }}>{selectedSlot.slotNumber}</div>
                                        </div>
                                    )}

                                    {startTime && endTime && (
                                        <div style={{ padding: '16px 0', borderTop: '1px solid #333' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: 14, marginBottom: 8 }}>
                                                <span>Estimated Total</span>
                                                <span style={{ color: '#fff', fontWeight: 700 }}>₹{calculatePrice()}</span>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 800 }}>
                                                <span>Amount to Pay</span>
                                                <span style={{ color: '#a855f7' }}>₹{calculatePrice()}</span>
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={booking || !selectedSlot}
                                        style={{
                                            background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                                            color: 'white',
                                            padding: '16px',
                                            borderRadius: 16,
                                            border: 'none',
                                            fontWeight: 700,
                                            fontSize: 16,
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: 10,
                                            boxShadow: '0 10px 20px rgba(168, 85, 247, 0.3)',
                                            transition: 'transform 0.2s',
                                            opacity: !selectedSlot ? 0.6 : 1
                                        }}
                                    >
                                        {booking ? <Loader className="animate-spin" /> : 'Confirm Reservation'}
                                        <ChevronRight size={20} />
                                    </button>
                                </form>
                                
                                <div style={{ marginTop: 20, textAlign: 'center', opacity: 0.5, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                    <Shield size={12} /> SSL Encrypted • Secure Payment
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}