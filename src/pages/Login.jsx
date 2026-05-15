import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ChevronRight, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../api/axios';
import useAuthStore from '../store/authStore';

export default function Login() {
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuthStore();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const res = await api.post('/auth/login', data);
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

            toast.success(`Welcome back, ${d.fullName.split(' ')[0]}!`);

            if (d.role === 'ROLE_ADMIN') navigate('/admin');
            else if (d.role === 'ROLE_PARKING_OWNER') navigate('/owner');
            else navigate('/dashboard');

        } catch (err) {
            const msg = err.response?.data?.message || 'Invalid email or password';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: '#0a0c10', // Dark background as per image
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
        }}>

            {/* ── LEFT PANEL (UNTOUCHED) ── */}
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
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                        linear-gradient(rgba(245,166,35,0.05) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(245,166,35,0.05) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                }} />

                <div style={{ position: 'relative' }}>
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 36, height: 36,
                            background: 'var(--amber)',
                            borderRadius: 8,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <span style={{ color: 'var(--navy)', fontWeight: 800, fontSize: 16 }}>P</span>
                        </div>
                        <div>
                            <div style={{ fontWeight: 800, fontSize: 14, letterSpacing: '0.05em', color: 'white' }}>SMART PARK</div>
                            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>CIVIC PARKING · EST. 2026</div>
                        </div>
                    </Link>
                </div>

                <div style={{ position: 'relative' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 40, maxWidth: 240 }}>
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} style={{
                                height: 52,
                                border: `1.5px solid ${i === 2 ? 'var(--amber)' : 'rgba(255,255,255,0.15)'}`,
                                borderRadius: 6,
                                background: i === 2 ? 'rgba(245,166,35,0.15)' : 'transparent',
                            }} />
                        ))}
                    </div>
                    <h2 style={{ fontSize: 36, fontWeight: 900, color: 'white', letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 16 }}>
                        Your bay is<br />waiting for you.
                    </h2>
                    <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, maxWidth: 320 }}>
                        Sign in to access your reservations, view your floor plan, and manage your parking history.
                    </p>
                </div>

                <div style={{ position: 'relative', fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>
                    © Smart Park 2026
                </div>
            </div>

            {/* ── RIGHT FORM CONTAINER (STYLED TO MATCH IMAGE) ── */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
            }}>
                <div style={{
                    width: '100%',
                    maxWidth: '440px',
                    background: '#161b22',
                    padding: '48px 40px',
                    borderRadius: '24px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    animation: 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}>
                    <div style={{ textAlign: 'center', marginBottom: 32 }}>
                        <h1 style={{ fontSize: 32, fontWeight: 800, color: '#fff', marginBottom: 12 }}>Welcome Back</h1>
                        <p style={{ fontSize: 14, color: '#8b949e' }}>
                            New here? <Link to="/register" style={{ color: '#f5a623', fontWeight: 600, textDecoration: 'none' }}>Join Smart Park</Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <div className="form-group">
                            <label style={{ display: 'block', color: '#8b949e', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.05em' }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                {...register('email', { 
                                    required: 'Email is required',
                                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
                                })}
                                style={{
                                    width: '100%',
                                    padding: '14px 5px',
                                    background: '#0d1117',
                                    border: `1px solid ${errors.email ? '#ff4d4d' : 'rgba(255,255,255,0.1)'}`,
                                    borderRadius: '12px',
                                    color: '#fff',
                                    outline: 'none',
                                    transition: 'all 0.2s ease'
                                }}
                                className="input-focus"
                            />
                        </div>

                        <div className="form-group">
                            <label style={{ display: 'block', color: '#8b949e', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.05em' }}>
                                Password
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    {...register('password', { required: 'Password is required' })}
                                    style={{
                                        width: '100%',
                                        padding: '14px 5px',
                                        background: '#0d1117',
                                        border: `1px solid ${errors.password ? '#ff4d4d' : 'rgba(255,255,255,0.1)'}`,
                                        borderRadius: '12px',
                                        color: '#fff',
                                        outline: 'none',
                                        transition: 'all 0.2s ease'
                                    }}
                                    className="input-focus"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#8b949e', cursor: 'pointer' }}
                                >
                                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '16px',
                                background: '#f5a623',
                                color: '#000',
                                border: 'none',
                                borderRadius: '12px',
                                fontWeight: 700,
                                fontSize: 16,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 8,
                                transition: 'transform 0.2s ease, background 0.2s ease',
                                opacity: loading ? 0.7 : 1
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = '#e69512'}
                            onMouseLeave={e => e.currentTarget.style.background = '#f5a623'}
                        >
                            {loading ? "Signing in..." : <>Sign in <ChevronRight size={20} /></>}
                        </button>
                    </form>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '32px 0' }}>
                        <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
                        <span style={{ fontSize: 12, color: '#8b949e', fontWeight: 600 }}>OR</span>
                        <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
                    </div>

                    <a
                        href="http://localhost:8080/oauth2/authorize/google?redirect_uri=http://localhost:5173/oauth2/redirect"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 12,
                            padding: '14px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '12px',
                            fontSize: 15,
                            fontWeight: 600,
                            color: '#fff',
                            background: 'transparent',
                            textDecoration: 'none',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                        }}
                    >
                        <svg width="20" height="20" viewBox="0 0 18 18">
                            <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                            <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.18-2.54H1.83v2.07A8 8 0 008.98 17z"/>
                            <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 010-3.04V5.41H1.83a8 8 0 000 7.18l2.67-2.07z"/>
                            <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.83 5.4L4.5 7.49a4.77 4.77 0 014.48-3.3z"/>
                        </svg>
                        Google
                    </a>
                </div>
            </div>

            <style>{`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .input-focus:focus {
                    border-color: #f5a623 !important;
                    box-shadow: 0 0 0 4px rgba(245, 166, 35, 0.1);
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