import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    MapPin, Zap, Shield, CreditCard,
    ChevronRight, ArrowRight, Clock,
    Car, CheckCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Animated counter
function Counter({ end, suffix = '', duration = 2000 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !started.current) {
                started.current = true;
                let start = 0;
                const step = end / (duration / 16);
                const timer = setInterval(() => {
                    start += step;
                    if (start >= end) {
                        setCount(end);
                        clearInterval(timer);
                    } else {
                        setCount(Math.floor(start));
                    }
                }, 16);
            }
        });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
    const [hoveredCard, setHoveredCard] = useState(null);
    const [hoveredStep, setHoveredStep] = useState(null);
    const [expandCTA, setExpandCTA] = useState(false);

    const features = [
        {
            icon: <MapPin size={22} />,
            title: 'Civic-grade coverage',
            desc: 'Curated structures across districts. Every bay surveyed, numbered, and lit.',
            num: '01',
            color: '#FF6B6B',
            bgColor: 'rgba(255, 107, 107, 0.95)',
        },
        {
            icon: <Zap size={22} />,
            title: 'Real-time availability',
            desc: 'Terminals stream occupancy by the second. No circling — see what\'s open before you arrive.',
            num: '02',
            color: '#4ECDC4',
            bgColor: 'rgba(78, 205, 196, 0.95)',
        },
        {
            icon: <Shield size={22} />,
            title: 'Guarded & insured',
            desc: '24/7 attended facilities. Vehicle logged on entry, handed back on the dot.',
            num: '03',
            color: '#45B7D1',
            bgColor: 'rgba(69, 183, 209, 0.95)',
        },
        {
            icon: <CreditCard size={22} />,
            title: 'Pay once, park calm',
            desc: 'Razorpay-backed checkout. Reserve for an hour or a week — we hold the bay.',
            num: '04',
            color: '#F5A623',
            bgColor: 'rgba(245, 166, 35, 0.95)',
        },
    ];

    const steps = [
        {
            num: '01',
            title: 'Select a garage',
            desc: 'Browse curated structures by city. Every lot lists hourly rate, address, and live availability.',
            color: '#FF6B6B',
            
        },
        {
            num: '02',
            title: 'Pick a bay on the floor plan',
            desc: 'The floor grid shows in pure white what\'s available, grey what\'s occupied. Amber is yours.',
            color: '#4ECDC4',
        },
        {
            num: '03',
            title: 'Pay and arrive',
            desc: 'Razorpay checkout. A confirmation with your bay number lands in your account. Drive in.',
            color: '#45B7D1',
        },
    ];

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
            <Navbar />

            {/* ── HERO WITH CAR BACKGROUND ── */}
            <section style={{
                minHeight: '100vh',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                alignItems: 'center',
                gap: 48,
                maxWidth: 1800,
                margin: '0 auto',
                padding: '0 24px',
                paddingTop: 64,
                position: 'relative',
                overflow: 'hidden',
            }}>
               <div style={{
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    overflow: 'hidden'
}}>
    <img
        src="https://electricvehicles.in/wp-content/uploads/2018/07/super-cars-10.jpg"
        alt="parking"
        style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 5,
            filter: 'blur(2px)',
            animation: 'zoom 12s ease-in-out infinite alternate'
        }}
    />
</div>

<div style={{
    position: 'absolute',
    inset: 0,
    zIndex: 0
}} />

                {/* Left */}
                <div className="page-enter" style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 24,
                    }}>
                        <div style={{
                            width: 8, height: 8,
                            borderRadius: '50%',
                            background: 'var(--amber)',
                            animation: 'pulse 2s infinite',
                        }} />
                        <span style={{
                            fontSize: 11,
                            fontWeight: 600,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                        }}>
                            Smart Parking · Bookings · Civic Mobility
                        </span>
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(40px, 6vw, 72px)',
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: '-0.03em',
                        marginBottom: 8,
                    }}>
                        The quietest
                    </h1>
                    <h1 style={{
                        fontSize: 'clamp(40px, 6vw, 72px)',
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: '-0.03em',
                        marginBottom: 8,
                    }}>
                        way to claim
                    </h1>
                    <h1 style={{
                        fontSize: 'clamp(40px, 6vw, 72px)',
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: '-0.03em',
                        marginBottom: 32,
                        position: 'relative',
                        display: 'inline-block',
                    }}>
                        a city bay.
                        <span style={{
                            position: 'absolute',
                            bottom: 4,
                            left: 0,
                            right: 0,
                            height: 4,
                            background: 'var(--amber)',
                            borderRadius: 2,
                        }} />
                    </h1>

                    <p style={{
                        fontSize: 20,
                        color: 'var(--muted)',
                        lineHeight: 1.7,
                        maxWidth: 460,
                        marginBottom: 40,
                        marginTop: 16,
                    }}>
                        SmartPark is a reservation terminal for serious drivers.
                        Find an attended garage, pick your bay on the live floor
                        plan, pay, and walk straight in.
                    </p>

                    <div style={{
                        display: 'flex',
                        gap: 12,
                        flexWrap: 'wrap',
                    }}>
                        <Link to="/locations" className="btn btn-primary"
                            style={{ fontSize: 15, padding: '14px 28px' }}>
                            Find a garage
                            <ChevronRight size={16} />
                        </Link>
                        <Link to="/register" className="btn btn-outline"
                            style={{ fontSize: 15, padding: '14px 28px' }}>
                            Open an account
                        </Link>
                    </div>

                    {/* Stats */}
                    <div style={{
                        display: 'flex',
                        gap: 40,
                        marginTop: 56,
                        paddingTop: 32,
                        borderTop: '1px solid var(--border)',
                    }}>
                        {[
                            { value: 4, suffix: '', label: 'FLAGSHIP GARAGES' },
                            { value: 124, suffix: '', label: 'ATTENDED BAYS' },
                            { value: 2026, suffix: '', label: 'EDITION' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div style={{
                                    fontSize: 28,
                                    fontWeight: 800,
                                    letterSpacing: '-0.02em',
                                }}>
                                    <Counter end={stat.value} suffix={stat.suffix} />
                                </div>
                                <div style={{
                                    fontSize: 10,
                                    letterSpacing: '0.1em',
                                    color: 'var(--muted)',
                                    fontWeight: 600,
                                    marginTop: 2,
                                }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right — hero image card */}
                <div style={{
                    position: 'relative',
                    height: 520,
                    animation: 'fadeUp 0.6s ease 0.2s both',
                    zIndex: 1,
                }}>
                    {/* Main image */}
                    <div style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 20,
                        overflow: 'hidden',
                        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                        position: 'relative',
                    }}>
                        {/* Grid overlay */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `
                                linear-gradient(rgba(245,166,35,0.05) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(245,166,35,0.05) 1px, transparent 1px)
                            `,
                            backgroundSize: '40px 40px',
                        }} />

                        {/* Parking visual */}
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <div style={{ textAlign: 'center' }}>
                                {/* Parking floor plan mini */}
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(4, 1fr)',
                                    gap: 8,
                                    marginBottom: 20,
                                }}>
                                    {Array.from({ length: 12 }).map((_, i) => (
                                        <div key={i} style={{
                                            width: 48,
                                            height: 64,
                                            border: `2px solid ${
                                                i === 5
                                                    ? 'var(--amber)'
                                                    : i % 3 === 0
                                                    ? 'rgba(255,255,255,0.15)'
                                                    : 'rgba(255,255,255,0.3)'
                                            }`,
                                            borderRadius: 6,
                                            background: i === 5
                                                ? 'rgba(245,166,35,0.2)'
                                                : i % 3 === 0
                                                ? 'rgba(255,255,255,0.05)'
                                                : 'transparent',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}>
                                            {i === 5 && (
                                                <Car size={16}
                                                    color="var(--amber)"
                                                    style={{ opacity: 0.8 }}
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div style={{
                                    color: 'rgba(255,255,255,0.4)',
                                    fontSize: 11,
                                    letterSpacing: '0.1em',
                                }}>
                                    LIVE FLOOR PLAN
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating badge */}
                    <div style={{
                        position: 'absolute',
                        bottom: 32,
                        right: -20,
                        background: 'var(--amber)',
                        borderRadius: 12,
                        padding: '16px 20px',
                        boxShadow: '0 8px 32px rgba(245,166,35,0.4)',
                        animation: 'float 3s ease-in-out infinite',
                    }}>
                        <div style={{
                            fontSize: 10,
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            color: 'rgba(26,26,46,0.7)',
                        }}>BAY LIVE</div>
                        <div style={{
                            fontSize: 28,
                            fontWeight: 900,
                            color: 'var(--navy)',
                            lineHeight: 1.1,
                        }}>A · 12</div>
                        <div style={{
                            fontSize: 11,
                            color: 'rgba(26,26,46,0.6)',
                            marginTop: 4,
                        }}>held · 09:00 → 17:00</div>
                    </div>

                    {/* Small floating card */}
                    <div style={{
                        position: 'absolute',
                        top: 32,
                        left: -20,
                        background: 'white',
                        borderRadius: 12,
                        padding: '12px 16px',
                        boxShadow: 'var(--shadow-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        animation: 'float 3s ease-in-out 1s infinite',
                    }}>
                        <CheckCircle size={16} color="#2ecc71" />
                        <div>
                            <div style={{
                                fontSize: 12, fontWeight: 700
                            }}>Booking confirmed</div>
                            <div style={{
                                fontSize: 10, color: 'var(--muted)'
                            }}>SP-20260501-429873</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FEATURES WITH CAR BACKGROUND & COLORFUL CARDS ── */}
            <section style={{
                padding: '100px 0',
                borderTop: '1px solid var(--border)',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Car background */}
                <div style={{
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    overflow: 'hidden'
}}>
    <img
        src="https://wallpapercave.com/wp/wp3425558.jpg"
        alt="garage"
        style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 5,
            filter: 'grayscale(20%) blur(2px)',
            animation: 'zoom 12s ease-in-out infinite alternate'
        }}
    />
</div>

<div style={{
    position: 'absolute',
    inset: 0,
    zIndex: 0
}} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 2fr',
                        gap: 64,
                        alignItems: 'start',
                    }}>
                        {/* Left label */}
                        <div style={{
                            position: 'sticky',
                            top: 100,
                        }}>
                            <div className="tag" style={{ marginBottom: 12 }}>
                                § 01 — THE SERVICE
                            </div>
                            <h2 style={{
                                fontSize: 36,
                                fontWeight: 800,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.2,
                            }}>
                                Every bay surveyed.<br />
                                Every booking witnessed.
                            </h2>
                            <div style={{
                                fontSize: 12,
                                color: 'var(--muted)',
                                marginTop: 16,
                                letterSpacing: '0.05em',
                            }}>
                                updated · Apr 2026
                            </div>
                        </div>

                        {/* Feature cards with colors */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 20,
                        }}>
                            {features.map((f, i) => (
                                <div
                                    key={i}
                                    onMouseEnter={() => setHoveredCard(i)}
                                    onMouseLeave={() => setHoveredCard(null)}
                                    style={{
                                        padding: 32,
                                        cursor: 'default',
                                        background: hoveredCard === i ? f.bgColor : 'white',
                                        border: `2px solid ${hoveredCard === i ? f.color : 'var(--border)'}`,
                                        borderRadius: 16,
                                        transition: 'all 0.5s cubic-bezier(0.23, 1, 0.320, 1)',
                                        transform: hoveredCard === i ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
                                        boxShadow: hoveredCard === i 
                                            ? `0 25px 50px ${f.color}40`
                                            : '0 5px 15px rgba(0,0,0,0.08)',
                                    }}
                                >
                                    <div style={{
                                        width: 50, height: 50,
                                        background: hoveredCard === i ? 'rgba(255,255,255,0.2)' : f.color,
                                        borderRadius: 12,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: 20,
                                        transition: 'all 0.5s ease',
                                        transform: hoveredCard === i ? 'scale(1.15) rotate(5deg)' : 'scale(1) rotate(0deg)',
                                        color: hoveredCard === i ? 'white' : 'white',
                                    }}>
                                        {f.icon}
                                    </div>
                                    <h3 style={{
                                        fontSize: 16,
                                        fontWeight: 700,
                                        marginBottom: 12,
                                        color: hoveredCard === i ? 'white' : 'var(--navy)',
                                        transition: 'color 0.5s ease',
                                    }}>{f.title}</h3>
                                    <p style={{
                                        fontSize: 14,
                                        color: hoveredCard === i ? 'rgba(255,255,255,0.9)' : 'var(--muted)',
                                        lineHeight: 1.6,
                                        transition: 'color 0.5s ease',
                                    }}>{f.desc}</p>
                                    <div style={{
                                        marginTop: 20,
                                        fontSize: 12,
                                        fontWeight: 700,
                                        color: hoveredCard === i ? 'rgba(255,255,255,0.8)' : f.color,
                                        letterSpacing: '0.05em',
                                        transition: 'color 0.5s ease',
                                    }}>{f.num}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS WITH CAR BACKGROUND & COLORED STEPS ── */}
            <section style={{
                padding: '100px 0',
                borderTop: '1px solid var(--border)',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Car background */}
                <div style={{
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    overflow: 'hidden'
}}>
    <img
        src="https://wallpaperaccess.com/full/11207.jpg"
        alt="parking slots"
        style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 5,
            filter: 'blur(2px)',
            animation: 'zoom 12s ease-in-out infinite alternate'
        }}
    />
</div>

<div style={{
    position: 'absolute',
    inset: 0,
    zIndex: 0
}} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 2fr',
                        gap: 64,
                        alignItems: 'start',
                    }}>
                        {/* Left */}
                        <div style={{ position: 'sticky', top: 100 }}>
                            <div className="tag" style={{ marginBottom: 12 }}>
                                § 02 — THE PROCEDURE
                            </div>
                            <h2 style={{
                                fontSize: 40,
                                fontWeight: 800,
                                letterSpacing: '-0.02em',
                                lineHeight: 1.2,
                            }}>
                                Three steps.<br />
                                No dashboard dance.
                            </h2>
                            <Link to="/locations"
                                className="btn btn-amber"
                                style={{
                                    marginTop: 32,
                                    display: 'inline-flex',
                                }}>
                                Browse garages
                                <ChevronRight size={16} />
                            </Link>
                        </div>

                        {/* Steps with colored backgrounds */}
                      {/* Steps with colored backgrounds */}
<div style={{ display: 'grid', gap: 20 }}>
    {steps.map((step, i) => (
        <div
            key={i}
            onMouseEnter={() => setHoveredStep(i)}
            onMouseLeave={() => setHoveredStep(null)}
            style={{
                display: 'grid',
                gridTemplateColumns: '60px 1fr',
                gap: 24,
                padding: 32,

                // ✅ WHITE → FULL COLOR ON HOVER
                background: hoveredStep === i ? step.color : 'white',

                border: `2px solid ${
                    hoveredStep === i ? step.color : 'var(--border)'
                }`,

                borderRadius: 16,
                transition: 'all 0.5s cubic-bezier(0.23, 1, 0.320, 1)',

                transform:
                    hoveredStep === i
                        ? 'translateX(12px) scale(1.01)'
                        : 'translateX(0) scale(1)',

                boxShadow:
                    hoveredStep === i
                        ? `0 20px 40px ${step.color}40`
                        : '0 5px 15px rgba(0,0,0,0.08)',
            }}
        >
            {/* Number box */}
            <div
                style={{
                    width: 60,
                    height: 60,

                    // ✅ box adapts like feature cards
                    background:
                        hoveredStep === i
                            ? 'rgba(255,255,255,0.2)'
                            : step.color,

                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                    fontWeight: 700,
                    color: 'white',
                    transition: 'all 0.5s ease',
                    transform:
                        hoveredStep === i
                            ? 'scale(1.1) rotate(5deg)'
                            : 'scale(1) rotate(0deg)',
                }}
            >
                {step.num}
            </div>

            {/* Text */}
            <div>
                <div
                    style={{
                        fontSize: 18,
                        fontWeight: 700,
                        marginBottom: 8,

                        // ✅ text turns white
                        color:
                            hoveredStep === i
                                ? 'white'
                                : 'var(--navy)',

                        transition: 'color 0.5s ease',
                    }}
                >
                    {step.title}
                </div>

                <div
                    style={{
                        fontSize: 14,
                        lineHeight: 1.6,
                        maxWidth: 480,

                        color:
                            hoveredStep === i
                                ? 'rgba(255,255,255,0.9)'
                                : 'var(--muted)',

                        transition: 'color 0.5s ease',
                    }}
                >
                    {step.desc}
                </div>
            </div>
        </div>
    ))}
</div>
                    </div>
                </div>
            </section>

            {/* ── CTA - ENLARGED ── */}
            <section style={{
                padding: '100px 0',
                borderTop: '1px solid var(--border)',
            }}>
                <div className="container">
                    <div
                        onMouseEnter={() => setExpandCTA(true)}
                        onMouseLeave={() => setExpandCTA(false)}
                        style={{
                            background: 'var(--navy)',
                            borderRadius: 24,
                            padding: expandCTA ? '100px 80px' : '72px 64px',
                            display: 'grid',
                            gridTemplateColumns: '1fr auto',
                            alignItems: 'center',
                            gap: 40,
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.6s cubic-bezier(0.23, 1, 0.320, 1)',
                            minHeight: expandCTA ? '580px' : '480px',
                        }}>
                        {/* Background decoration */}
                        <div style={{
                            position: 'absolute',
                            top: -40, right: -40,
                            width: 240, height: 240,
                            borderRadius: '50%',
                            background: 'rgba(245,166,35,0.08)',
                            transition: 'all 0.6s ease',
                            transform: expandCTA ? 'scale(1.2)' : 'scale(1)',
                        }} />
                        <div style={{
                            position: 'absolute',
                            bottom: -60, left: '30%',
                            width: 300, height: 300,
                            borderRadius: '50%',
                            background: 'rgba(245,166,35,0.04)',
                            transition: 'all 0.6s ease',
                            transform: expandCTA ? 'scale(1.3)' : 'scale(1)',
                        }} />

                        <div style={{ position: 'relative' }}>
                            <div style={{
                                fontSize: 20,
                                fontWeight: 700,
                                letterSpacing: '0.12em',
                                color: 'var(--amber)',
                                marginBottom: 16,
                            }}>
                                START PARKING SMARTER
                            </div>
                            <h2 style={{
                                fontSize: expandCTA ? 55 : 50,
                                fontWeight: 900,
                                color: 'white',
                                letterSpacing: '-0.02em',
                                lineHeight: 1.15,
                                marginBottom: 16,
                                transition: 'font-size 0.6s ease',
                            }}>
                                Your bay is waiting.<br />
                                Claim it now.
                            </h2>
                            <p style={{
                                fontSize: 25,
                                color: 'rgba(236, 232, 232, 0.96)',
                                lineHeight: 1.6,
                                transition: 'opacity 0.6s ease',
                                opacity: expandCTA ? 1 : 0.9,
                            }}>
                                No monthly fees. No subscriptions.
                                Just pay for what you park.
                            </p>
                        </div>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 12,
                            position: 'relative',
                            transition: 'transform 0.6s ease',
                            transform: expandCTA ? 'scale(1.08)' : 'scale(1)',
                        }}>
                            <Link to="/locations" className="btn btn-amber"
                                style={{ fontSize: 15, padding: '16px 32px', whiteSpace: 'nowrap' }}>
                                Find a garage
                                <ArrowRight size={16} />
                            </Link>
                            <Link to="/register"
                                style={{
                                    textAlign: 'center',
                                    fontSize: 16,
                                    color: 'rgba(255,255,255,0.5)',
                                    padding: '8px',
                                    transition: 'all 0.5s ease',
                                }}
                                onMouseEnter={e => {
                                    e.target.style.color = 'white';
                                    e.target.style.transform = 'translateX(4px)';
                                }}
                                onMouseLeave={e => {
                                    e.target.style.color = 'rgba(255,255,255,0.5)';
                                    e.target.style.transform = 'translateX(0)';
                                }}
                            >
                                Create free account →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(0.8); }
                }
                @keyframes fadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @media (max-width: 768px) {
                    section > div {
                        grid-template-columns: 1fr !important;
                    }
                }
                    @keyframes zoom {
    0% {
        transform: scale(1) translate(0px, 0px) rotate(0deg);
        filter: brightness(0.9);
    }
    25% {
        transform: scale(1.05) translate(-10px, -8px) rotate(0.3deg);
        filter: brightness(1);
    }
    50% {
        transform: scale(1.08) translate(8px, -6px) rotate(-0.3deg);
        filter: brightness(1.05);
    }
    75% {
        transform: scale(1.1) translate(-6px, 6px) rotate(0.2deg);
        filter: brightness(1);
    }
    100% {
        transform: scale(1.12) translate(10px, 8px) rotate(-0.2deg);
        filter: brightness(0.95);
    }
}
}
            `}</style>
        </div>
        
    );
}