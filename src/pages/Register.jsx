import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ChevronRight, AlertCircle, Check } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../api/axios';
import useAuthStore from '../store/authStore';

export default function Register() {
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuthStore();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    const password = watch('password', '');

    const passwordChecks = [
        { label: 'At least 8 characters', ok: password.length >= 8 },
        { label: 'One uppercase letter', ok: /[A-Z]/.test(password) },
        { label: 'One number', ok: /[0-9]/.test(password) },
        { label: 'One special character', ok: /[@#$%^&+=!]/.test(password) },
    ];

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const res = await api.post('/auth/register', {
                fullName: data.fullName,
                email: data.email,
                password: data.password,
                phoneNumber: data.phoneNumber,
            });

            const { data: d } = res.data;

            login(
                {
                    userId: d.userId,
                    fullName: d.fullName,
                    email: d.email,
                    role: d.role,
                },
                d.accessToken,
                d.refreshToken
            );

            toast.success(`Welcome, ${d.fullName.split(' ')[0]}! Account created.`);
            navigate('/dashboard');

        } catch (err) {
            const msg = err.response?.data?.message || 'Registration failed';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: '#0a0a0c', // Darker background for the whole page
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            fontFamily: "'Inter', sans-serif",
        }}>
            {/* Left panel - UNTOUCHED */}
            <div style={{
                background: 'var(--navy)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 48,
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `
                        linear-gradient(rgba(245,166,35,0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(245,166,35,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }} />

                <Link to="/" style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                }}>
                    <div style={{
                        width: 36, height: 36,
                        background: 'var(--amber)',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <span style={{
                            color: 'var(--navy)',
                            fontWeight: 800,
                            fontSize: 16,
                        }}>P</span>
                    </div>
                    <div>
                        <div style={{
                            fontWeight: 800,
                            fontSize: 14,
                            letterSpacing: '0.05em',
                            color: 'white',
                        }}>SMART PARK</div>
                        <div style={{
                            fontSize: 9,
                            color: 'rgba(255,255,255,0.4)',
                            letterSpacing: '0.1em',
                        }}>CIVIC PARKING · EST. 2026</div>
                    </div>
                </Link>

                <div style={{ position: 'relative' }}>
                    <h2 style={{
                        fontSize: 36,
                        fontWeight: 900,
                        color: 'white',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2,
                        marginBottom: 24,
                    }}>
                        Join the civic<br />
                        parking network.
                    </h2>

                    {[
                        'Real-time bay availability',
                        'Instant booking confirmation',
                        'QR code entry & exit',
                        'Secure Razorpay payments',
                        'Full booking history',
                    ].map((item, i) => (
                        <div key={i} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            marginBottom: 12,
                        }}>
                            <div style={{
                                width: 20, height: 20,
                                background: 'rgba(245,166,35,0.2)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}>
                                <Check size={11} color="var(--amber)" />
                            </div>
                            <span style={{
                                fontSize: 13,
                                color: 'rgba(255,255,255,0.65)',
                            }}>
                                {item}
                            </span>
                        </div>
                    ))}
                </div>

                <div style={{
                    position: 'relative',
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.25)',
                }}>
                    © Smart Park 2026
                </div>
            </div>

            {/* Right — NEW STYLED FORM CONTAINER */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 40,
                overflowY: 'auto',
                background: '#0a0a0c',
            }}>
                <div style={{
                    width: '100%',
                    maxWidth: '480px',
                    padding: '40px',
                    background: '#121214',
                    borderRadius: '24px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    animation: 'registerSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}>
                    <div style={{ marginBottom: 32 }}>
                        <span style={{
                            display: 'inline-block',
                            padding: '6px 12px',
                            background: 'rgba(245, 166, 35, 0.1)',
                            color: 'var(--amber)',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: '700',
                            letterSpacing: '0.1em',
                            marginBottom: '16px',
                            border: '1px solid rgba(245, 166, 35, 0.2)'
                        }}>
                             ENROLLMENT
                        </span>
                        <h1 style={{
                            fontSize: '28px',
                            fontWeight: 800,
                            color: '#fff',
                            letterSpacing: '-0.03em',
                            margin: 0
                        }}>
                            Get Started
                        </h1>
                        <p style={{
                            fontSize: '14px',
                            color: '#88888e',
                            marginTop: '8px',
                        }}>
                            Already a member?{' '}
                            <Link to="/login" style={{
                                color: 'var(--amber)',
                                textDecoration: 'none',
                                fontWeight: '600',
                                borderBottom: '1px solid rgba(245, 166, 35, 0.3)',
                                transition: 'all 0.2s'
                            }}>
                                Sign in here
                            </Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {/* Input Group Template */}
                        {[
                            { name: 'fullName', label: 'FULL NAME', type: 'text', placeholder: 'John Wick', icon: null },
                            { name: 'email', label: 'EMAIL ADDRESS', type: 'email', placeholder: 'john@park.com', icon: null },
                            { name: 'phoneNumber', label: 'PHONE NUMBER', type: 'tel', placeholder: '9876543210', icon: null }
                        ].map((field) => (
                            <div key={field.name}>
                                <label style={{ fontSize: '10px', fontWeight: '700', color: '#52525b', letterSpacing: '0.1em', marginBottom: '8px', display: 'block' }}>
                                    {field.label}
                                </label>
                                <input
                                    {...register(field.name, { required: true })}
                                    type={field.type}
                                    placeholder={field.placeholder}
                                    style={{
                                        width: '100%',
                                        background: '#1a1a1e',
                                        border: '1px solid #27272a',
                                        borderRadius: '12px',
                                        padding: '12px 16px',
                                        color: '#fff',
                                        fontSize: '14px',
                                        outline: 'none',
                                        transition: 'border-color 0.2s',
                                        boxSizing: 'border-box'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--amber)'}
                                    onBlur={(e) => e.target.style.borderColor = '#27272a'}
                                />
                                {errors[field.name] && (
                                    <span style={{ color: '#ff4d4d', fontSize: '11px', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <AlertCircle size={10} /> Required
                                    </span>
                                )}
                            </div>
                        ))}

                        {/* Password Field */}
                        <div>
                            <label style={{ fontSize: '10px', fontWeight: '700', color: '#52525b', letterSpacing: '0.1em', marginBottom: '8px', display: 'block' }}>
                                PASSWORD
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    {...register('password', { required: true, minLength: 8 })}
                                    placeholder="••••••••"
                                    style={{
                                        width: '100%',
                                        background: '#1a1a1e',
                                        border: '1px solid #27272a',
                                        borderRadius: '12px',
                                        padding: '12px 16px',
                                        color: '#fff',
                                        fontSize: '14px',
                                        outline: 'none',
                                        boxSizing: 'border-box'
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#52525b', cursor: 'pointer' }}
                                >
                                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            
                            {/* Password Strength Indicators */}
                            {password.length > 0 && (
                                <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                    {passwordChecks.map((check, i) => (
                                        <div key={i} style={{
                                            display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px',
                                            color: check.ok ? '#4ade80' : '#52525b'
                                        }}>
                                            {check.ok ? <Check size={10} /> : <div style={{ width: '10px', height: '1px', background: '#27272a' }} />}
                                            {check.label}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                marginTop: '10px',
                                background: 'var(--amber)',
                                color: 'var(--navy)',
                                border: 'none',
                                borderRadius: '12px',
                                padding: '16px',
                                fontWeight: '700',
                                fontSize: '15px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                transition: 'transform 0.2s, opacity 0.2s',
                            }}
                            onMouseEnter={(e) => !loading && (e.target.style.transform = 'translateY(-2px)')}
                            onMouseLeave={(e) => !loading && (e.target.style.transform = 'translateY(0)')}
                        >
                            {loading ? "PROCESSING..." : "CREATE ACCOUNT"}
                            {!loading && <ChevronRight size={18} />}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', fontSize: '11px', color: '#52525b', marginTop: '24px' }}>
                        Secured by Industry Standard Encryption
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes registerSlideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @media (max-width: 768px) {
                    div[style*="grid-template-columns: 1fr 1fr"] {
                        grid-template-columns: 1fr !important;
                    }
                    div[style*="background: var(--navy)"] {
                        display: none !important;
                    }
                }
            `}</style>
        </div>
    );
}