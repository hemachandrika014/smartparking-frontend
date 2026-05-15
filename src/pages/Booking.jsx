import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { CreditCard, AlertCircle, Check } from 'lucide-react';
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

    useEffect(() => {
        fetchBookingAndPayment();
        // Load Razorpay script on component mount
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
    try {
        setPaying(true);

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

            handler: async function (response) {
                try {
                    await api.post('/payments/verify', {
                        razorpayOrderId: response.razorpay_order_id,
                        razorpayPaymentId: response.razorpay_payment_id,
                        razorpaySignature: response.razorpay_signature,
                        bookingId: parseInt(id) // ✅ FIXED
                    });

                    toast.success('Payment Successful ✅');
                    fetchBookingAndPayment();

                } catch (error) {
                    console.error(error);
                    toast.error('Verification failed');
                }
            },

            modal: {
                ondismiss: function () {
                    toast.error('Payment cancelled');
                }
            },

            prefill: {
                name: orderData.customerName,
                email: orderData.customerEmail,
                contact: orderData.customerPhone
            },

            theme: {
                color: '#F5A623'
            }
        };

        // ✅ Razorpay safety check
        if (!window.Razorpay) {
            toast.error('Razorpay not loaded');
            return;
        }

        const rzp = new window.Razorpay(options);
        rzp.open();

    } catch (error) {
        console.error('Payment error:', error);
        toast.error(error.response?.data?.message || 'Payment failed');
    } finally {
        setPaying(false);
    }
};

    const scanEntry = async () => {
        try {
            const res = await api.patch(`/bookings/scan/entry/${booking.bookingReference}`);
            toast.success('Entry scanned!');
            setBooking(res.data.data);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to scan entry');
        }
    };

const scanExit = async () => {
    try {
        const res = await api.patch(`/bookings/scan/exit/${booking.bookingReference}`);
        toast.success('Exit scanned!');
        setBooking(res.data.data);
    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.message || 'Failed to scan exit');
    }
};

    if (loading) {
        return (
            <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
                <Navbar />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 64px)' }}>
                    <div className="spinner" />
                </div>
            </div>
        );
    }

    if (!booking) {
        return (
            <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
                <Navbar />
                <div style={{ padding: '80px 0' }}>
                    <div className="container">
                        <h2>Booking not found</h2>
                    </div>
                </div>
            </div>
        );
    }

    const isPaid = payment?.status === 'SUCCESS';
    const isConfirmed = booking.status === 'CONFIRMED' || booking.status === 'ACTIVE' || booking.status === 'COMPLETED';

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
            <Navbar />

            <section style={{ padding: '80px 0' }}>
                <div className="container" style={{ maxWidth: 1200 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
                        {/* Left */}
                        <div>
                            <div className="tag" style={{ marginBottom: 12 }}>§ BOOKING</div>
                            <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 24 }}>
                                {booking?.parkingSlot?.parkingLocation?.name}
                            </h1>

                            <div className="card" style={{ padding: 24, marginBottom: 24 }}>
                                <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Details</h2>
                                
                                <div style={{ display: 'grid', gap: 16 }}>
                                    <div>
                                        <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase' }}>Bay</div>
                                        <div style={{ fontSize: 15, fontWeight: 700 }}>{booking?.parkingSlot?.slotNumber}</div>
                                    </div>

                                    <div>
                                        <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase' }}>Check-in</div>
                                        <div style={{ fontSize: 13, fontWeight: 600 }}>{new Date(booking?.startTime).toLocaleString()}</div>
                                    </div>

                                    <div>
                                        <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase' }}>Check-out</div>
                                        <div style={{ fontSize: 13, fontWeight: 600 }}>{new Date(booking?.endTime).toLocaleString()}</div>
                                    </div>

                                    <div style={{ paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 700 }}>
                                            <span>Amount</span>
                                            <span style={{ color: 'var(--amber)' }}>₹{booking?.estimatedAmount}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {isConfirmed && (
                                <div className="card" style={{ padding: 24, background: 'rgba(46,204,113,0.05)', border: '1px solid rgba(46,204,113,0.2)' }}>
                                    <h2 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Scan Status</h2>
                                    <div style={{ display: 'grid', gap: 12 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: booking.entryScanned ? 'rgba(46,204,113,0.1)' : 'var(--border)', borderRadius: 8 }}>
                                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: booking.entryScanned ? '#2ecc71' : 'var(--muted)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>
                                                {booking.entryScanned ? '✓' : '○'}
                                            </div>
                                            <span style={{ fontSize: 13, fontWeight: 600, color: booking.entryScanned ? '#27ae60' : 'var(--muted)' }}>Entry Scanned</span>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: booking.exitScanned ? 'rgba(46,204,113,0.1)' : 'var(--border)', borderRadius: 8 }}>
                                            <div style={{ width: 24, height: 24, borderRadius: '50%', background: booking.exitScanned ? '#2ecc71' : 'var(--muted)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>
                                                {booking.exitScanned ? '✓' : '○'}
                                            </div>
                                            <span style={{ fontSize: 13, fontWeight: 600, color: booking.exitScanned ? '#27ae60' : 'var(--muted)' }}>Exit Scanned</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right */}
                        <div>
                            <div className="card" style={{ padding: 32, background: isPaid ? 'rgba(46,204,113,0.08)' : 'white', border: isPaid ? '1px solid rgba(46,204,113,0.3)' : '1px solid var(--border)', position: 'sticky', top: 100 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                                    <div style={{ width: 44, height: 44, background: isPaid ? 'rgba(46,204,113,0.15)' : 'var(--border)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {isPaid ? <Check size={20} color="#27ae60" /> : <CreditCard size={20} />}
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: 18, fontWeight: 700 }}>{isPaid ? 'Payment received' : 'Secure payment'}</h2>
                                        <p style={{ fontSize: 12, color: 'var(--muted)' }}>via Razorpay</p>
                                    </div>
                                </div>

                                {isPaid ? (
                                    <>
                                        <div style={{ background: 'rgba(46,204,113,0.08)', padding: 16, borderRadius: 8, marginBottom: 16 }}>
                                            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>Payment ID</div>
                                            <div style={{ fontSize: 13, fontWeight: 600, wordBreak: 'break-all' }}>{payment?.razorpayPaymentId}</div>
                                        </div>

                                        {!booking.entryScanned && (
                                            <button onClick={scanEntry} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 12 }}>
                                                Scan Entry
                                            </button>
                                        )}

                                        {booking.entryScanned && !booking.exitScanned && (
                                            <button onClick={scanExit} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: 12 }}>
                                                Scan Exit
                                            </button>
                                        )}

                                        {booking.exitScanned && (
                                            <div style={{ textAlign: 'center', padding: 12, background: 'rgba(46,204,113,0.1)', borderRadius: 8, color: '#27ae60', fontWeight: 600, fontSize: 12 }}>
                                                ✓ Booking Completed
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <div style={{ background: 'rgba(255,165,0,0.08)', border: '1px solid var(--border)', borderRadius: 8, padding: 12, marginBottom: 20, display: 'flex', gap: 10 }}>
                                            <AlertCircle size={16} color="var(--amber)" />
                                            <div style={{ fontSize: 12, color: 'var(--text)' }}>Complete payment to confirm booking</div>
                                        </div>

                                        <div style={{ marginBottom: 24, padding: 16, background: 'var(--bg)', borderRadius: 8 }}>
                                            <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, marginBottom: 4 }}>TOTAL AMOUNT</div>
                                            <div style={{ fontSize: 32, fontWeight: 900 }}>₹{booking?.estimatedAmount}</div>
                                        </div>

                                        <button onClick={handlePayment} disabled={paying} className="btn btn-amber" style={{ width: '100%', justifyContent: 'center', padding: 14, opacity: paying ? 0.7 : 1 }}>
                                            {paying ? 'Processing...' : 'Proceed to pay'}
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}