import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="vibrant-footer">
            {/* The Animated Top Border */}
            <div className="footer-border-glow"></div>

            <div className="footer-container">
                {/* Left Section: Logo & Copyright */}
                <div className="footer-left">
                    <div className="f-logo-box">
                        <span className="f-logo-letter">P</span>
                    </div>
                    <div className="f-copyright">
                        <span className="f-brand">SMART<span>PARK</span></span>
                        <span className="f-tag">© 2026 · A PREMIUM CIVIC SERVICE</span>
                    </div>
                </div>

                {/* Center Section: Animated Links */}
                <div className="footer-center">
                    {[
                        { label: 'Find Parking', to: '/locations' },
                        { label: 'Register', to: '/register' },
                        { label: 'Sign In', to: '/login' },
                    ].map((link) => (
                        <Link key={link.label} to={link.to} className="f-link">
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Right Section: Tech Stack */}
                <div className="footer-right">
                    <div className="tech-badge">
                        <span className="tech-dot"></span>
                        BY HEMA CHANDRIKA
                    </div>
                </div>
            </div>

            <style>{`
                .vibrant-footer {
                    background: #050505;
                    padding: 60px 0 40px 0;
                    position: relative;
                    overflow: hidden;
                    width: 100%;
                }

                /* Animated Top Border Line */
                .footer-border-glow {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background: linear-gradient(90deg, 
                        transparent, 
                        #6366f1, 
                        #ec4899, 
                        #a855f7, 
                        transparent
                    );
                    background-size: 200% 100%;
                    animation: borderMove 4s linear infinite;
                }

                .footer-container {
                    max-width: 1400px;
                    margin: 0 auto;
                    padding: 0 4%;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 30px;
                }

                /* Left Side */
                .footer-left {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }

                .f-logo-box {
                    width: 36px;
                    height: 36px;
                    background: #111;
                    border: 1px solid #222;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: 0.3s;
                }

                .f-logo-letter {
                    color: white;
                    font-weight: 900;
                    font-size: 1.1rem;
                }

                .f-copyright {
                    display: flex;
                    flex-direction: column;
                }

                .f-brand {
                    color: white;
                    font-weight: 800;
                    font-size: 0.9rem;
                    letter-spacing: 1px;
                }

                .f-brand span {
                    background: linear-gradient(to right, #6366f1, #ec4899);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .f-tag {
                    color: #64748b;
                    font-size: 0.65rem;
                    font-weight: 600;
                    margin-top: 2px;
                }

                /* Center Links */
                .footer-center {
                    display: flex;
                    gap: 32px;
                }

                .f-link {
                    color: #94a3b8;
                    text-decoration: none;
                    font-size: 0.85rem;
                    font-weight: 600;
                    transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    position: relative;
                }

                .f-link::after {
                    content: '';
                    position: absolute;
                    bottom: -5px;
                    left: 0;
                    width: 0;
                    height: 1px;
                    background: #6366f1;
                    transition: 0.3s;
                }

                .f-link:hover {
                    color: white;
                }

                .f-link:hover::after {
                    width: 100%;
                }

                /* Right Side Tech Stack */
                .footer-right {
                    color: #475569;
                }

                .tech-badge {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 0.7rem;
                    font-weight: 800;
                    letter-spacing: 1px;
                    background: #111;
                    padding: 8px 16px;
                    border-radius: 20px;
                    border: 1px solid #1a1a1a;
                }

                .tech-dot {
                    width: 6px;
                    height: 6px;
                    background: #22c55e;
                    border-radius: 50%;
                    box-shadow: 0 0 10px #22c55e;
                    animation: pulse 2s infinite;
                }

                @keyframes borderMove {
                    0% { background-position: 100% 0%; }
                    100% { background-position: -100% 0%; }
                }

                @keyframes pulse {
                    0% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.5); opacity: 0.5; }
                    100% { transform: scale(1); opacity: 1; }
                }

                @media (max-width: 768px) {
                    .footer-container {
                        flex-direction: column;
                        text-align: center;
                    }
                    .footer-left, .footer-center {
                        flex-direction: column;
                        gap: 15px;
                    }
                }
            `}</style>
        </footer>
    );
}