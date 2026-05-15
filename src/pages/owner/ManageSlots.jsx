import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Plus, Trash2, Zap, LayoutGrid, Box, Car, BatteryCharging, ShieldCheck, MapPin, X, Layers, Info, Bike } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import Navbar from '../../components/Navbar';

export default function ManageSlots() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [slots, setSlots] = useState([]);
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [bulkMode, setBulkMode] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: {
            vehicleType: 'FOUR_WHEELER',
            floor: 0,
            isCovered: false,
            hasEVCharging: false,
            isHandicapped: false
        }
    });

    const theme = {
        bg: '#0a0a0c',
        card: '#16161a',
        accent: '#6366f1',
        secondary: '#06b6d4',
        glass: 'rgba(255, 255, 255, 0.03)',
        border: 'rgba(255, 255, 255, 0.08)',
        textMuted: '#94a3b8'
    };

    useEffect(() => {
        fetchLocationAndSlots();
    }, [id]);

    const fetchLocationAndSlots = async () => {
        setLoading(true);
        try {
            const locRes = await api.get(`/parking/locations/${id}`);
            setLocation(locRes.data.data);
            const slotsRes = await api.get(`/parking/locations/${id}/slots`);
            setSlots(slotsRes.data.data || []);
        } catch (err) {
            toast.error('Failed to load data');
            navigate('/owner/locations');
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        setSubmitting(true);
        try {
            const payload = {
                ...data,
                floor: parseInt(data.floor),
            };

            if (bulkMode) {
                const count = parseInt(data.count);
                const baseNumber = parseInt(data.baseNumber);
                for (let i = 0; i < count; i++) {
                    await api.post(`/parking/locations/${id}/slots`, {
                        ...payload,
                        slotNumber: `${data.zone}${baseNumber + i}`,
                    });
                }
            } else {
                await api.post(`/parking/locations/${id}/slots`, payload);
            }
            toast.success(bulkMode ? 'Batch deployment successful!' : 'Slot created!');
            reset();
            setShowForm(false);
            fetchLocationAndSlots();
        } catch (err) {
            toast.error('Failed to create slot');
        } finally {
            setSubmitting(false);
        }
    };

    const deleteSlot = async (slotId) => {
        if (!window.confirm('Mark this slot for maintenance?')) return;
        try {
            await api.patch(`/parking/slots/${slotId}/status?status=MAINTENANCE`);
            toast.success('Slot status updated');
            fetchLocationAndSlots();
        } catch (err) {
            toast.error('Operation failed');
        }
    };

    if (loading) return <div style={{ background: theme.bg, minHeight: '100vh' }}><Navbar /></div>;

    const availableSlots = slots.filter(s => s.status === 'AVAILABLE');

    return (
        <div style={{ background: theme.bg, minHeight: '100vh', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
            <Navbar />
            <main style={{ padding: '80px 20px', maxWidth: 1200, margin: '0 auto' }}>
                
                {/* Header Section */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 20 }}>
                    <div>
                        <h1 style={{ fontSize: 32, fontWeight: 800, margin: 0 }}>{location?.name}</h1>
                        <p style={{ color: theme.textMuted, marginTop: 5 }}>{availableSlots.length} Available / {slots.length} Total Slots</p>
                    </div>
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        style={{ 
                            background: showForm ? theme.glass : theme.accent, 
                            color: 'white', border: 'none', padding: '12px 24px', 
                            borderRadius: 12, fontWeight: 600, cursor: 'pointer', 
                            display: 'flex', alignItems: 'center', gap: 8 
                        }}
                    >
                        {showForm ? <X size={18} /> : <Plus size={18} />} {showForm ? 'Cancel' : 'Add Slots'}
                    </button>
                </div>

                {/* Form Section */}
                {showForm && (
                    <div style={{ background: theme.card, borderRadius: 20, padding: 30, marginBottom: 40, border: `1px solid ${theme.border}`, boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                        <div style={{ display: 'flex', gap: 10, marginBottom: 30 }}>
                            {['Single Slot', 'Bulk Add'].map((label, idx) => (
                                <button key={label} onClick={() => setBulkMode(idx === 1)} style={{ background: (bulkMode === (idx === 1)) ? 'rgba(99, 102, 241, 0.1)' : 'transparent', color: (bulkMode === (idx === 1)) ? theme.accent : theme.textMuted, border: `1px solid ${(bulkMode === (idx === 1)) ? theme.accent : theme.border}`, padding: '8px 20px', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>{label}</button>
                            ))}
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)}>
                            {/* Grid for Inputs (Beside each other) */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
                                {bulkMode ? (
                                    <>
                                        <div>
                                            <label style={labelStyle}>Zone Prefix</label>
                                            <input {...register('zone', { required: true })} placeholder="e.g. A" style={inputStyle} />
                                        </div>
                                        <div>
                                            <label style={labelStyle}>Start Number</label>
                                            <input type="number" {...register('baseNumber', { required: true })} placeholder="100" style={inputStyle} />
                                        </div>
                                        <div>
                                            <label style={labelStyle}>Total Quantity</label>
                                            <input type="number" {...register('count', { required: true })} placeholder="10" style={inputStyle} />
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <label style={labelStyle}>Slot Identifier</label>
                                            <input {...register('slotNumber', { required: true })} placeholder="A-101" style={inputStyle} />
                                        </div>
                                        <div>
                                            <label style={labelStyle}>Zone</label>
                                            <input {...register('zone', { required: true })} placeholder="A" style={inputStyle} />
                                        </div>
                                    </>
                                )}
                                <div>
                                    <label style={labelStyle}>Floor</label>
                                    <input type="number" {...register('floor')} style={inputStyle} />
                                </div>
                                <div>
                                    <label style={labelStyle}>Vehicle Type</label>
                                    <select {...register('vehicleType')} style={inputStyle}>
                                        <option value="FOUR_WHEELER">4 Wheeler (Car)</option>
                                        <option value="TWO_WHEELER">2 Wheeler (Bike)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Features Selection */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 25, marginTop: 25, padding: '20px', background: 'rgba(0,0,0,0.15)', borderRadius: 12 }}>
                                {[
                                    { id: 'isCovered', label: 'Covered', icon: <ShieldCheck size={16}/> },
                                    { id: 'hasEVCharging', label: 'EV Charging', icon: <BatteryCharging size={16}/> },
                                    { id: 'isHandicapped', label: 'Accessible', icon: <Info size={16}/> }
                                ].map(item => (
                                    <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer', color: theme.textMuted }}>
                                        <input type="checkbox" {...register(item.id)} style={{ width: 18, height: 18, accentColor: theme.accent }} />
                                        {item.icon} {item.label}
                                    </label>
                                ))}
                            </div>

                            <button type="submit" disabled={submitting} style={{ width: '100%', background: theme.accent, color: 'white', border: 'none', padding: '15px', borderRadius: 12, fontWeight: 700, cursor: 'pointer', marginTop: 30, fontSize: 16 }}>
                                {submitting ? 'Deploying...' : 'Initialize Slots'}
                            </button>
                        </form>
                    </div>
                )}

                {/* Grid View */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
                    {slots.map(slot => (
                        <div key={slot.id} className="slot-card" style={{ 
                            background: theme.card, border: `1px solid ${theme.border}`, borderRadius: 18, 
                            padding: 20, transition: 'all 0.2s ease', opacity: slot.status === 'AVAILABLE' ? 1 : 0.5 
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                                <div style={{ color: theme.accent }}>
                                    {slot.vehicleType === 'TWO_WHEELER' ? <Bike size={20} /> : <Car size={20} />}
                                </div>
                                <button onClick={() => deleteSlot(slot.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 4 }}><Trash2 size={16} /></button>
                            </div>
                            <div style={{ fontSize: 24, fontWeight: 900 }}>{slot.slotNumber}</div>
                            <div style={{ fontSize: 11, color: theme.textMuted, display: 'flex', gap: 8, marginTop: 4 }}>
                                <span>Floor {slot.floor}</span> • <span>Zone {slot.zone}</span>
                            </div>
                            <div style={{ display: 'flex', gap: 8, marginTop: 15 }}>
                                {slot.hasEVCharging && <BatteryCharging size={14} color={theme.secondary} />}
                                {slot.isCovered && <ShieldCheck size={14} color="#10b981" />}
                                <div style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 800, color: slot.status === 'AVAILABLE' ? '#10b981' : '#f59e0b' }}>{slot.status}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <style>{`
                .slot-card:hover { transform: translateY(-4px); border-color: ${theme.accent} !important; box-shadow: 0 10px 20px rgba(0,0,0,0.3); }
                input::placeholder { color: #4b5563; }
            `}</style>
        </div>
    );
}

const labelStyle = { 
    fontSize: 12, 
    color: '#94a3b8', 
    marginBottom: 8, 
    display: 'block', 
    textTransform: 'uppercase', 
    fontWeight: 700, 
    letterSpacing: '0.05em' 
};

const inputStyle = { 
    width: '100%', 
    background: 'rgba(255,255,255,0.04)', 
    border: '1px solid rgba(255,255,255,0.1)', 
    borderRadius: '10px', 
    padding: '12px 16px', 
    color: 'white', 
    outline: 'none', 
    fontSize: '14px',
    transition: 'border-color 0.2s ease'
};