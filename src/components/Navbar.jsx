import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Menu, X, ChevronRight, LogOut, LayoutDashboard, BookOpen, User, Shield } from 'lucide-react';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';
import api from '../api/axios';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [dropOpen, setDropOpen] = useState(false);
    const { isAuthenticated, user, logout } = useAuthStore();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
        setDropOpen(false);
    }, [location]);

    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        } catch (_) {}
        logout();
        toast.success('Logged out successfully');
        navigate('/');
    };

    const getDashboardLink = () => {
        if (!user) return '/dashboard';
        if (user.role === 'ROLE_ADMIN') return '/admin';
        if (user.role === 'ROLE_PARKING_OWNER') return '/owner';
        return '/dashboard';
    };

    return (
        <>
            <nav className={`vibrant-nav ${scrolled ? 'scrolled' : ''}`}>
                <div className="nav-wrapper">
                    {/* Far Left: Big Bold Logo */}
                    <Link to="/" className="main-logo">
                        <div className="logo-box">
                            <span className="logo-letter">P</span>
                            <div className="logo-glow"></div>
                        </div>
                        <div className="logo-brand">
                            <h1 className="brand-title">SMART<span>PARK</span></h1>
                            <p className="brand-subtitle">PREMIUM CIVIC SOLUTIONS</p>
                        </div>
                    </Link>

                    {/* Far Right: Actions */}
                    <div className="nav-right">
                        {isAuthenticated ? (
                            <div className="profile-zone">
                                <button 
                                    className={`user-pill ${dropOpen ? 'active' : ''}`}
                                    onClick={() => setDropOpen(!dropOpen)}
                                >
                                    <div className="user-avatar">
                                        {user?.fullName?.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="user-firstname">{user?.fullName?.split(' ')[0]}</span>
                                    <div className="pill-bg"></div>
                                </button>

                                {dropOpen && (
                                    <div className="premium-dropdown">
                                        <div className="drop-header">
                                            <div className="header-info">
                                                <strong>{user?.fullName}</strong>
                                                <span>{user?.email}</span>
                                            </div>
                                            <div className="role-tag">{user?.role?.split('_')[1]}</div>
                                        </div>
                                        <div className="drop-links">
                                            <Link to="/locations" className="drop-link">
                                                <MapPin size={18} /> <span>Find Parking</span>
                                            </Link>
                                            <Link to={getDashboardLink()} className="drop-link">
                                                <LayoutDashboard size={18} /> <span>Dashboard</span>
                                            </Link>
                                            <Link to="/my-bookings" className="drop-link">
                                                <BookOpen size={18} /> <span>My Bookings</span>
                                            </Link>
                                            <button onClick={handleLogout} className="drop-link logout">
                                                <LogOut size={18} /> <span>Sign Out</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="auth-zone">
                                <Link to="/login" className="link-signin">Sign In</Link>
                                <Link to="/register" className="btn-reserve">
                                    <span>Reserve Spot</span>
                                    <ChevronRight size={16} />
                                </Link>
                            </div>
                        )}

                        {/* Hamburger */}
                        <button className="hamburg-btn" onClick={() => setMenuOpen(!menuOpen)}>
                            {menuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* Animated Mobile Overlay */}
                <div className={`vibrant-mobile-overlay ${menuOpen ? 'active' : ''}`}>
                    <div className="mobile-content">
                        <Link to="/locations" onClick={() => setMenuOpen(false)}>FIND PARKING</Link>
                        {isAuthenticated ? (
                            <>
                                <Link to={getDashboardLink()} onClick={() => setMenuOpen(false)}>DASHBOARD</Link>
                                <Link to="/my-bookings" onClick={() => setMenuOpen(false)}>MY BOOKINGS</Link>
                                <button onClick={handleLogout} className="m-logout">SIGN OUT</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" onClick={() => setMenuOpen(false)}>SIGN IN</Link>
                                <Link to="/register" className="m-cta" onClick={() => setMenuOpen(false)}>REGISTER NOW</Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            <style>{`
                .vibrant-nav {
                    position: fixed;
                    top: 0; left: 0; right: 0;
                    height: 90px;
                    z-index: 1000;
                    background: #050505;
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                    transition: all 0.4s ease;
                    display: flex;
                    align-items: center;
                }

                .vibrant-nav.scrolled {
                    height: 70px;
                    background: rgba(5, 5, 5, 0.9);
                    backdrop-filter: blur(20px);
                }

                .nav-wrapper {
                    width: 100%;
                    padding: 0 4%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                /* LOGO SECTION */
                .main-logo {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    text-decoration: none;
                }

                .logo-box {
                    position: relative;
                    width: 48px;
                    height: 48px;
                    background: linear-gradient(135deg, #6366f1, #a855f7);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                }

                .logo-letter {
                    color: white;
                    font-size: 1.8rem;
                    font-weight: 900;
                    z-index: 2;
                }

                .logo-glow {
                    position: absolute;
                    width: 150%; height: 150%;
                    background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%);
                    animation: rotate 4s linear infinite;
                }

                .brand-title {
                    color: white;
                    font-size: 1.4rem;
                    font-weight: 900;
                    letter-spacing: -0.02em;
                    margin: 0;
                    line-height: 1;
                }

                .brand-title span {
                    background: linear-gradient(to right, #6366f1, #ec4899);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .brand-subtitle {
                    color: #64748b;
                    font-size: 0.65rem;
                    font-weight: 700;
                    letter-spacing: 0.2em;
                    margin-top: 4px;
                }

                /* RIGHT SECTION */
                .nav-right {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                }

                .auth-zone { display: flex; align-items: center; gap: 1.5rem; }

                .link-signin {
                    color: #94a3b8;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 0.9rem;
                    transition: 0.3s;
                }

                .link-signin:hover { color: white; }

                .btn-reserve {
                    background: white;
                    color: black;
                    padding: 12px 24px;
                    border-radius: 30px;
                    font-weight: 700;
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.9rem;
                    transition: 0.4s;
                }

                .btn-reserve:hover {
                    transform: scale(1.05);
                    box-shadow: 0 0 20px rgba(99, 102, 241, 0.4);
                }

                /* USER PILL & DROPDOWN */
                .profile-zone { position: relative; }
                .user-pill {
                    background: #111;
                    border: 1px solid #222;
                    padding: 6px 16px 6px 6px;
                    border-radius: 40px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    cursor: pointer;
                    position: relative;
                    overflow: hidden;
                    z-index: 1;
                }

                .user-avatar {
                    width: 32px; height: 32px;
                    background: linear-gradient(135deg, #6366f1, #a855f7);
                    border-radius: 50%;
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 800;
                }

                .user-firstname { color: #e2e8f0; font-weight: 600; font-size: 0.9rem; }

                .premium-dropdown {
                    position: absolute;
                    top: calc(100% + 15px);
                    right: 0;
                    width: 280px;
                    background: #0f0f0f;
                    border: 1px solid #222;
                    border-radius: 20px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.4);
                    padding: 10px;
                    animation: dropFade 0.3s ease;
                }

                .drop-header {
                    padding: 15px;
                    border-bottom: 1px solid #222;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .header-info strong { display: block; color: white; font-size: 0.95rem; }
                .header-info span { color: #64748b; font-size: 0.75rem; }

                .role-tag {
                    background: #6366f1; color: white;
                    padding: 2px 8px; border-radius: 6px;
                    font-size: 0.6rem; font-weight: 800; text-transform: uppercase;
                }

                .drop-link {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 15px;
                    color: #94a3b8;
                    text-decoration: none;
                    font-weight: 500;
                    border-radius: 12px;
                    transition: 0.2s;
                }

                .drop-link:hover { background: #1a1a1a; color: white; }
                .drop-link.logout { color: #f87171; background: none; border: none; width: 100%; cursor: pointer; }

                /* MOBILE */
                .hamburg-btn {
                    display: none;
                    background: none; border: none; color: white; cursor: pointer;
                }

                .vibrant-mobile-overlay {
                    position: fixed;
                    top: 0; right: -100%;
                    width: 100%; height: 100vh;
                    background: #000;
                    transition: 0.5s cubic-bezier(0.7, 0, 0.3, 1);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .vibrant-mobile-overlay.active { right: 0; }

                .mobile-content { display: flex; flex-direction: column; gap: 2rem; align-items: center; }
                .mobile-content a, .m-logout {
                    font-size: 2rem; font-weight: 900; color: white; text-decoration: none;
                    background: none; border: none;
                }
                .m-cta { color: #6366f1 !important; }

                @keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes dropFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

                @media (max-width: 992px) {
                    .auth-zone, .profile-zone { display: none; }
                    .hamburg-btn { display: block; }
                    .vibrant-nav { height: 70px; }
                }
            `}</style>
        </>
    );
}