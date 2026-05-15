import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { CreditCard, AlertCircle, Check, MapPin, Calendar, Clock, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion'; // Added for premium animations
import toast from 'react-hot-toast';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Booking() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [payment, setPayment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);

    // --- CORE LOGIC (UNCHANGED) ---
    useEffect(() => {
        fetchBookingAndPayment();
        loadRazorpayScript();
    }, [id]);

    const loadRazorpayScript = () => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.head.appendChild(script);
    };

    const fetchBookingAndPayment = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/bookings/${id}`);
            setBooking(res.data.data);
            try {
                const payRes = await api.get(`/payments/booking/${id}`);
                setPayment(payRes.data.data);
            } catch (_) {}
        } catch (err) {
            toast.error('Failed to load booking');
            navigate('/my-bookings');
        } finally {
            setLoading(false);
        }
    };

    const handlePayment = async () => {
        setPaying(true);
        try {
            const orderRes = await api.post('/payments/create-order', {
                bookingId: parseInt(id),
            });
            const orderData = orderRes.data.data;
            
            const options = {
                key: orderData.razorpayKeyId,
                amount: orderData.amount * 100,
                currency: 'INR',
                name: 'Smart Parking',
                description: `Booking - ${booking?.parkingSlot?.parkingLocation?.name}`,
                order_id: orderData.razorpayOrderId,
                handler: async (response) => {
                    toast.success('Payment Successful ✅');
                    try {
                        await api.post('/payments/verify', {
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                            bookingId: parseInt(id),
                        });
                        setPaying(false);
                        setTimeout(() => fetchBookingAndPayment(), 1500);
                    } catch (error) {
                        toast.error('Verification failed');
                        setPaying(false);
                    }
                },
                modal: { ondismiss: () => { toast.info('Payment cancelled'); setPaying(false); } },
                prefill: { name: orderData.customerName, email: orderData.customerEmail, contact: orderData.customerPhone },
                theme: { color: '#F5A623' }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create payment order');
            setPaying(false);
        }
    };

    const scanEntry = async () => {
        try {
            const res = await api.patch(`/bookings/scan/entry/${booking.bookingReference}`);
            toast.success('Entry scanned!');
            setBooking(res.data.data);
        } catch (err) { toast.error(err.response?.data?.message || 'Failed to scan entry'); }
    };

    const scanExit = async () => {
        try {
            const res = await api.patch(`/bookings/scan/exit/${booking.bookingReference}`);
            toast.success('Exit scanned!');
            setBooking(res.data.data);
        } catch (err) { toast.error(err.response?.data?.message || 'Failed to scan exit'); }
    };

    // --- UI RENDERING (MODERNIZED) ---

    if (loading) return (
        <div style={{ background: '#0f172a', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    style={{ width: 40, height: 40, border: '3px solid rgba(255,255,255,0.1)', borderTopColor: '#F5A623', borderRadius: '50%' }}
                />
            </div>
        </div>
    );

    const isPaid = payment?.status === 'SUCCESS';
    const isConfirmed = ['CONFIRMED', 'ACTIVE', 'COMPLETED'].includes(booking?.status);

    return (
        <div style={{ background: '#f8fafc', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            <Navbar />

            <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ padding: '60px 0' }}
            >
                <div className="container" style={{ maxWidth: 1100 }}>
                    
                    {/* Header Section */}
                    <div style={{ marginBottom: 40 }}>
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }}
                            style={{ color: '#F5A623', fontWeight: 800, letterSpacing: '2px', fontSize: 12, marginBottom: 8 }}
                        >
                            RESERVATION DETAILS
                        </motion.div>
                        <h1 style={{ fontSize: 'clamp(24px, 5vw, 40px)', fontWeight: 900, color: '#1e293b', letterSpacing: '-1px' }}>
                            {booking?.parkingSlot?.parkingLocation?.name}
                        </h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748b', marginTop: 8 }}>
                            <MapPin size={16} />
                            <span>{booking?.parkingSlot?.parkingLocation?.address || 'Premium Parking Zone'}</span>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'window.innerWidth > 992 ? "1.5fr 1fr" : "1fr"', gap: 32 }}>
                        
                        {/* Left Column: Details */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                            
                            <motion.div 
                                whileHover={{ y: -5 }}
                                style={{ background: 'white', borderRadius: 24, padding: 32, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05), 0 10px 10px -5px rgba(0,0,0,0.02)' }}
                            >
                                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 24, color: '#1e293b' }}>Space Allocation</h3>
                                
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                                    <div style={{ background: '#f1f5f9', padding: 20, borderRadius: 16 }}>
                                        <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Parking Bay</div>
                                        <div style={{ fontSize: 24, fontWeight: 900, color: '#F5A623' }}>{booking?.parkingSlot?.slotNumber}</div>
                                    </div>
                                    <div style={{ background: '#f1f5f9', padding: 20, borderRadius: 16 }}>
                                        <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>Booking Ref</div>
                                        <div style={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>#{booking?.bookingReference}</div>
                                    </div>
                                </div>

                                <div style={{ marginTop: 24, display: 'grid', gap: 16 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                        <div style={{ width: 40, height: 40, borderRadius: 12, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
                                            <Calendar size={20} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600 }}>CHECK-IN</div>
                                            <div style={{ fontWeight: 700, color: '#334155' }}>{new Date(booking?.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                        <div style={{ width: 40, height: 40, borderRadius: 12, background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f97316' }}>
                                            <Clock size={20} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600 }}>CHECK-OUT</div>
                                            <div style={{ fontWeight: 700, color: '#334155' }}>{new Date(booking?.endTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {isConfirmed && (
                                <motion.div 
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    style={{ background: '#0f172a', borderRadius: 24, padding: 32, color: 'white' }}
                                >
                                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, opacity: 0.8 }}>Access Control</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                        <div style={{ textAlign: 'center', padding: 16, borderRadius: 16, border: booking.entryScanned ? '1px solid #22c55e' : '1px solid #334155', background: booking.entryScanned ? 'rgba(34,197,94,0.1)' : 'transparent' }}>
                                            <div style={{ marginBottom: 8, color: booking.entryScanned ? '#22c55e' : '#475569' }}>
                                                <Check size={24} style={{ margin: '0 auto' }} />
                                            </div>
                                            <div style={{ fontSize: 12, fontWeight: 700 }}>ENTRY</div>
                                        </div>
                                        <div style={{ textAlign: 'center', padding: 16, borderRadius: 16, border: booking.exitScanned ? '1px solid #22c55e' : '1px solid #334155', background: booking.exitScanned ? 'rgba(34,197,94,0.1)' : 'transparent' }}>
                                            <div style={{ marginBottom: 8, color: booking.exitScanned ? '#22c55e' : '#475569' }}>
                                                <Check size={24} style={{ margin: '0 auto' }} />
                                            </div>
                                            <div style={{ fontSize: 12, fontWeight: 700 }}>EXIT</div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Right Column: Payment Sticky Card */}
                        <div style={{ position: 'relative' }}>
                            <motion.div 
                                layout
                                style={{ 
                                    position: 'sticky', 
                                    top: 100, 
                                    background: 'white', 
                                    borderRadius: 32, 
                                    padding: 32, 
                                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.08)',
                                    overflow: 'hidden'
                                }}
                            >
                                {/* Decorative background element */}
                                <div style={{ position: 'absolute', top: -50, right: -50, width: 150, height: 150, background: isPaid ? '#22c55e' : '#F5A623', borderRadius: '50%', opacity: 0.05 }} />

                                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
                                    <div style={{ width: 56, height: 56, borderRadius: 18, background: isPaid ? '#dcfce7' : '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {isPaid ? <Check size={28} color="#16a34a" /> : <CreditCard size={28} color="#ea580c" />}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 14, fontWeight: 600, color: '#64748b' }}>Status</div>
                                        <div style={{ fontSize: 20, fontWeight: 800, color: '#1e293b' }}>{isPaid ? 'Payment Verified' : 'Pending Payment'}</div>
                                    </div>
                                </div>

                                <AnimatePresence mode="wait">
                                    {isPaid ? (
                                        <motion.div key="paid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                            <div style={{ background: '#f8fafc', padding: 20, borderRadius: 20, marginBottom: 24, border: '1px dashed #cbd5e1' }}>
                                                <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700, marginBottom: 4 }}>TRANSACTION ID</div>
                                                <div style={{ fontSize: 13, fontWeight: 700, color: '#334155', fontFamily: 'monospace' }}>{payment?.razorpayPaymentId}</div>
                                            </div>

                                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                                {!booking.entryScanned && (
                                                    <motion.button whileTap={{ scale: 0.95 }} onClick={scanEntry} className="premium-btn-primary">
                                                        Arrive at Entrance
                                                    </motion.button>
                                                )}
                                                {booking.entryScanned && !booking.exitScanned && (
                                                    <motion.button whileTap={{ scale: 0.95 }} onClick={scanExit} className="premium-btn-primary">
                                                        Depart from Exit
                                                    </motion.button>
                                                )}
                                                {booking.exitScanned && (
                                                    <div style={{ background: '#dcfce7', color: '#16a34a', padding: 16, borderRadius: 16, textAlign: 'center', fontWeight: 800 }}>
                                                        COMPLETED
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.div key="unpaid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                            <div style={{ background: '#fef3c7', borderRadius: 16, padding: '12px 16px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
                                                <AlertCircle size={18} color="#d97706" />
                                                <span style={{ fontSize: 13, color: '#92400e', fontWeight: 600 }}>Payment required to secure bay</span>
                                            </div>

                                            <div style={{ marginBottom: 32 }}>
                                                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 700, marginBottom: 4 }}>TOTAL AMOUNT DUE</div>
                                                <div style={{ fontSize: 48, fontWeight: 900, color: '#1e293b', display: 'flex', alignItems: 'baseline', gap: 4 }}>
                                                    <span style={{ fontSize: 24, color: '#F5A623' }}>₹</span>
                                                    {booking?.estimatedAmount}
                                                </div>
                                            </div>

                                            <motion.button 
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={handlePayment} 
                                                disabled={paying} 
                                                className="premium-btn-pay"
                                            >
                                                {paying ? 'Processing...' : 'Complete Payment Now'}
                                                {!paying && <ChevronRight size={20} />}
                                            </motion.button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </motion.section>

            <Footer />

            <style>{`
                .premium-btn-pay {
                    width: 100%;
                    background: #F5A623;
                    color: white;
                    border: none;
                    padding: 20px;
                    border-radius: 20px;
                    font-weight: 800;
                    font-size: 16px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    transition: all 0.3s ease;
                    box-shadow: 0 10px 20px -5px rgba(245, 166, 35, 0.4);
                }
                .premium-btn-pay:hover {
                    background: #e59512;
                    box-shadow: 0 15px 25px -5px rgba(245, 166, 35, 0.5);
                }
                .premium-btn-primary {
                    width: 100%;
                    background: #1e293b;
                    color: white;
                    border: none;
                    padding: 18px;
                    border-radius: 18px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: 0.2s ease;
                }
                .premium-btn-primary:hover {
                    background: #0f172a;
                }
                .container {
                    padding: 0 24px;
                    margin: 0 auto;
                }
                @media (max-width: 992px) {
                    div[style*="grid-template-columns"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
}