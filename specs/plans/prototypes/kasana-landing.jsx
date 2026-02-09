import { useEffect, useRef, useState } from 'react';

// ─── Design tokens ──────────────────────────────────────────────────
const T = {
    terracotta: { 400: '#e8926f', 500: '#dc7046', 600: '#c9593a' },
    sage: { 300: '#a3baa5', 400: '#7a9a7d', 500: '#5a7d5d' },
    stone: {
        50: '#fafaf9',
        100: '#f5f5f4',
        200: '#e7e5e4',
        300: '#d6d3d1',
        400: '#a8a29e',
        500: '#78716c',
        600: '#57534e',
        700: '#44403c',
        800: '#292524',
        900: '#1c1917',
        950: '#0c0a09',
    },
    amber: '#f59e0b',
    purple: '#a855f7',
};

// ─── Micro Icons ────────────────────────────────────────────────────
const CheckIcon = ({ color = T.sage[400] }) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle
            cx="9"
            cy="9"
            r="8"
            stroke={color}
            strokeWidth="1.2"
            opacity="0.3"
        />
        <path
            d="M5.5 9.5L7.5 11.5L12.5 6.5"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const ArrowRight = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
        <path
            d="M3 8H13M13 8L9 4M13 8L9 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const HomeIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
            d="M4 14L14 5L24 14"
            stroke="#dc7046"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M7 12V22H12V17H16V22H21V12"
            stroke="#dc7046"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const UsersIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="10" r="4" stroke="#7a9a7d" strokeWidth="2" />
        <path
            d="M3 22C3 18.1 6.1 15 10 15C13.9 15 17 18.1 17 22"
            stroke="#7a9a7d"
            strokeWidth="2"
            strokeLinecap="round"
        />
        <circle
            cx="19"
            cy="11"
            r="3"
            stroke="#7a9a7d"
            strokeWidth="1.5"
            opacity="0.6"
        />
        <path
            d="M21 16C23.2 16.8 25 19 25 22"
            stroke="#7a9a7d"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
        />
    </svg>
);

const StarKidIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
            d="M14 4L16.5 10.5L23 11.5L18.5 16L19.5 23L14 20L8.5 23L9.5 16L5 11.5L11.5 10.5L14 4Z"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeLinejoin="round"
        />
    </svg>
);

const SparkleSmall = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
            d="M7 1L8 5L12 6L8 7L7 11L6 7L2 6L6 5L7 1Z"
            fill="#dc7046"
            opacity="0.7"
        />
    </svg>
);

const FireIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
            d="M14 4C14 4 8 10 8 16C8 19.3 10.7 22 14 22C17.3 22 20 19.3 20 16C20 10 14 4 14 4Z"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeLinejoin="round"
        />
        <path
            d="M14 14C14 14 12 16 12 18C12 19.1 12.9 20 14 20C15.1 20 16 19.1 16 18C16 16 14 14 14 14Z"
            stroke="#e8926f"
            strokeWidth="1.5"
            strokeLinejoin="round"
        />
    </svg>
);

const CalendarIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect
            x="4"
            y="6"
            width="20"
            height="18"
            rx="3"
            stroke="#a855f7"
            strokeWidth="2"
        />
        <path d="M4 12H24" stroke="#a855f7" strokeWidth="2" />
        <path
            d="M10 4V8M18 4V8"
            stroke="#a855f7"
            strokeWidth="2"
            strokeLinecap="round"
        />
    </svg>
);

const ShieldIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
            d="M14 3L5 7V14C5 19.5 9 23.5 14 25C19 23.5 23 19.5 23 14V7L14 3Z"
            stroke="#7a9a7d"
            strokeWidth="2"
            strokeLinejoin="round"
        />
        <path
            d="M10 14L13 17L18 11"
            stroke="#7a9a7d"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const XMark = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
            d="M3 3L11 11M11 3L3 11"
            stroke="#57534e"
            strokeWidth="1.5"
            strokeLinecap="round"
        />
    </svg>
);

// ─── Shared styles ──────────────────────────────────────────────────
const sectionStyle = { maxWidth: 1120, margin: '0 auto', padding: '0 24px' };

const btnPrimary = {
    background: T.terracotta[500],
    color: '#fff',
    border: 'none',
    padding: '14px 28px',
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 600,
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    transition: 'all 0.2s',
    textDecoration: 'none',
};

const btnSecondary = {
    ...btnPrimary,
    background: 'transparent',
    border: `1px solid ${T.stone[700]}`,
    color: T.stone[200],
};

// ─── Glow effects ───────────────────────────────────────────────────
const HeroGlow = () => (
    <div
        style={{
            position: 'absolute',
            top: '-30%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '130%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 0,
            background:
                'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(220,112,70,0.07) 0%, rgba(122,154,125,0.02) 50%, transparent 80%)',
        }}
    />
);

// ─── Animated counter hook ──────────────────────────────────────────
function useCountUp(end, duration = 1800, startOnView = true) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);

    useEffect(() => {
        if (!startOnView) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    const startTime = Date.now();
                    const tick = () => {
                        const elapsed = Date.now() - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.round(eased * end));
                        if (progress < 1) requestAnimationFrame(tick);
                    };
                    tick();
                }
            },
            { threshold: 0.3 },
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, duration, startOnView]);

    return [count, ref];
}

// ─── Fade-in on scroll ──────────────────────────────────────────────
function FadeIn({ children, delay = 0, style = {} }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) setVisible(true);
            },
            { threshold: 0.15 },
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);
    return (
        <div
            ref={ref}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`,
                ...style,
            }}
        >
            {children}
        </div>
    );
}

// ─── Feature card ───────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, color = T.terracotta[500] }) {
    return (
        <div
            style={{
                background: T.stone[900],
                border: `1px solid ${T.stone[800]}`,
                borderRadius: 16,
                padding: '28px 24px',
                transition: 'border-color 0.3s, transform 0.3s',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${color}30`;
                e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = T.stone[800];
                e.currentTarget.style.transform = 'translateY(0)';
            }}
        >
            <div
                style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: `${color}10`,
                    border: `1px solid ${color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 18,
                }}
            >
                {icon}
            </div>
            <h3
                style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: 17,
                    fontWeight: 600,
                    marginBottom: 8,
                    color: T.stone[100],
                }}
            >
                {title}
            </h3>
            <p
                style={{
                    fontSize: 14,
                    color: T.stone[400],
                    lineHeight: 1.65,
                    margin: 0,
                }}
            >
                {desc}
            </p>
        </div>
    );
}

// ─── FAQ item ───────────────────────────────────────────────────────
function FaqItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div
            style={{
                borderBottom: `1px solid ${T.stone[800]}`,
                padding: '20px 0',
                cursor: 'pointer',
            }}
            onClick={() => setOpen(!open)}
        >
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <h3
                    style={{
                        fontSize: 15,
                        fontWeight: 500,
                        color: T.stone[200],
                        margin: 0,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                >
                    {q}
                </h3>
                <span
                    style={{
                        color: T.stone[500],
                        fontSize: 20,
                        transition: 'transform 0.3s',
                        transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
                        flexShrink: 0,
                        marginLeft: 16,
                    }}
                >
                    +
                </span>
            </div>
            <div
                style={{
                    maxHeight: open ? 200 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.4s ease',
                }}
            >
                <p
                    style={{
                        fontSize: 14,
                        color: T.stone[400],
                        lineHeight: 1.7,
                        marginTop: 12,
                        marginBottom: 0,
                    }}
                >
                    {a}
                </p>
            </div>
        </div>
    );
}

// ─── Pricing toggle ─────────────────────────────────────────────────
function PricingToggle({ annual, setAnnual }) {
    return (
        <div
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                background: T.stone[900],
                border: `1px solid ${T.stone[800]}`,
                borderRadius: 100,
                padding: '4px 6px',
            }}
        >
            <button
                onClick={() => setAnnual(false)}
                style={{
                    padding: '8px 18px',
                    borderRadius: 100,
                    border: 'none',
                    background: !annual ? T.stone[700] : 'transparent',
                    color: !annual ? T.stone[100] : T.stone[500],
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    transition: 'all 0.2s',
                }}
            >
                Monthly
            </button>
            <button
                onClick={() => setAnnual(true)}
                style={{
                    padding: '8px 18px',
                    borderRadius: 100,
                    border: 'none',
                    background: annual ? T.stone[700] : 'transparent',
                    color: annual ? T.stone[100] : T.stone[500],
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    transition: 'all 0.2s',
                }}
            >
                Yearly{' '}
                <span
                    style={{ fontSize: 11, color: T.sage[400], marginLeft: 4 }}
                >
                    Save 17%
                </span>
            </button>
        </div>
    );
}

// ─── Dashboard mockup ───────────────────────────────────────────────
function DashboardMock() {
    const tasks = [
        {
            name: 'Wipe kitchen counters',
            room: 'Kitchen',
            time: '10 min',
            done: true,
        },
        {
            name: 'Vacuum living room',
            room: 'Living Room',
            time: '15 min',
            done: true,
        },
        {
            name: 'Clean bathroom mirror',
            room: 'Bathroom',
            time: '5 min',
            done: false,
        },
        {
            name: 'Take out recycling',
            room: 'General',
            time: '5 min',
            done: false,
        },
        {
            name: 'Dust bedroom shelves',
            room: 'Bedroom',
            time: '10 min',
            done: false,
        },
    ];

    return (
        <div
            style={{
                background: T.stone[950],
                border: `1px solid ${T.stone[800]}`,
                borderRadius: 20,
                overflow: 'hidden',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                boxShadow:
                    '0 32px 64px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03)',
            }}
        >
            {/* Browser chrome */}
            <div
                style={{
                    background: T.stone[900],
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    borderBottom: `1px solid ${T.stone[800]}`,
                }}
            >
                <div style={{ display: 'flex', gap: 6 }}>
                    <div
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: '#dc4a4a',
                        }}
                    />
                    <div
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: '#e9a23b',
                        }}
                    />
                    <div
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: '#5a7d5d',
                        }}
                    />
                </div>
                <div
                    style={{
                        flex: 1,
                        background: T.stone[800],
                        borderRadius: 6,
                        padding: '5px 12px',
                        fontSize: 11,
                        color: T.stone[500],
                        textAlign: 'center',
                    }}
                >
                    kasana.app/dashboard
                </div>
            </div>

            {/* App content */}
            <div style={{ padding: '24px 20px' }}>
                {/* Header row */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 20,
                    }}
                >
                    <div>
                        <p
                            style={{
                                fontSize: 12,
                                color: T.stone[500],
                                margin: '0 0 4px',
                                textTransform: 'uppercase',
                                letterSpacing: 1,
                            }}
                        >
                            Monday, Feb 9
                        </p>
                        <h3
                            style={{
                                fontSize: 18,
                                fontWeight: 700,
                                margin: 0,
                                color: T.stone[100],
                                fontFamily: "'Outfit', sans-serif",
                            }}
                        >
                            Good morning ☀️
                        </h3>
                    </div>
                    <div
                        style={{
                            background: `${T.amber}15`,
                            border: `1px solid ${T.amber}30`,
                            borderRadius: 12,
                            padding: '8px 14px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                        }}
                    >
                        <span style={{ fontSize: 16 }}>🔥</span>
                        <span
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 14,
                                fontWeight: 700,
                                color: T.amber,
                            }}
                        >
                            14
                        </span>
                        <span style={{ fontSize: 11, color: T.stone[400] }}>
                            day streak
                        </span>
                    </div>
                </div>

                {/* Progress */}
                <div
                    style={{
                        background: T.stone[900],
                        borderRadius: 12,
                        padding: '14px 16px',
                        marginBottom: 18,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                    }}
                >
                    <div
                        style={{
                            position: 'relative',
                            width: 44,
                            height: 44,
                            flexShrink: 0,
                        }}
                    >
                        <svg width="44" height="44" viewBox="0 0 44 44">
                            <circle
                                cx="22"
                                cy="22"
                                r="18"
                                fill="none"
                                stroke={T.stone[800]}
                                strokeWidth="4"
                            />
                            <circle
                                cx="22"
                                cy="22"
                                r="18"
                                fill="none"
                                stroke={T.sage[400]}
                                strokeWidth="4"
                                strokeDasharray={`${2 * Math.PI * 18 * 0.4} ${2 * Math.PI * 18}`}
                                strokeLinecap="round"
                                transform="rotate(-90 22 22)"
                            />
                        </svg>
                        <span
                            style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 11,
                                fontWeight: 700,
                                color: T.stone[200],
                                fontFamily: "'JetBrains Mono', monospace",
                            }}
                        >
                            40%
                        </span>
                    </div>
                    <div>
                        <p
                            style={{
                                fontSize: 13,
                                fontWeight: 600,
                                color: T.stone[200],
                                margin: '0 0 2px',
                            }}
                        >
                            2 of 5 tasks done
                        </p>
                        <p
                            style={{
                                fontSize: 11,
                                color: T.stone[500],
                                margin: 0,
                            }}
                        >
                            ~30 min remaining today
                        </p>
                    </div>
                </div>

                {/* Task list */}
                <div
                    style={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                >
                    {tasks.map((t, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                padding: '10px 12px',
                                borderRadius: 10,
                                background:
                                    i % 2 === 0
                                        ? 'transparent'
                                        : `${T.stone[900]}60`,
                                opacity: t.done ? 0.5 : 1,
                            }}
                        >
                            <div
                                style={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: 6,
                                    flexShrink: 0,
                                    border: t.done
                                        ? 'none'
                                        : `1.5px solid ${T.stone[600]}`,
                                    background: t.done
                                        ? T.sage[400]
                                        : 'transparent',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {t.done && (
                                    <svg
                                        width="12"
                                        height="12"
                                        viewBox="0 0 12 12"
                                        fill="none"
                                    >
                                        <path
                                            d="M2.5 6.5L4.5 8.5L9.5 3.5"
                                            stroke="#fff"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p
                                    style={{
                                        fontSize: 13,
                                        fontWeight: 500,
                                        margin: 0,
                                        color: t.done
                                            ? T.stone[500]
                                            : T.stone[200],
                                        textDecoration: t.done
                                            ? 'line-through'
                                            : 'none',
                                    }}
                                >
                                    {t.name}
                                </p>
                                <p
                                    style={{
                                        fontSize: 11,
                                        color: T.stone[600],
                                        margin: '2px 0 0',
                                    }}
                                >
                                    {t.room} · {t.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ═════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═════════════════════════════════════════════════════════════════════
export default function KasanaLanding() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [annual, setAnnual] = useState(true);
    const [mobileNav, setMobileNav] = useState(false);

    const handleSubmit = (e) => {
        e?.preventDefault?.();
        if (email.includes('@')) setSubmitted(true);
    };

    return (
        <div
            style={{
                background: T.stone[950],
                color: T.stone[100],
                minHeight: '100vh',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                WebkitFontSmoothing: 'antialiased',
            }}
        >
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(220, 112, 70, 0.3); }
        a { text-decoration: none; color: inherit; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes pulse-glow { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
      `}</style>

            {/* ═══ NAVIGATION ═══ */}
            <nav
                style={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 100,
                    background: `${T.stone[950]}e6`,
                    backdropFilter: 'blur(16px)',
                    borderBottom: `1px solid ${T.stone[800]}40`,
                }}
            >
                <div
                    style={{
                        ...sectionStyle,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        height: 64,
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                        }}
                    >
                        <span
                            style={{
                                fontSize: 22,
                                fontFamily: "'Outfit', sans-serif",
                                fontWeight: 700,
                                color: T.stone[100],
                            }}
                        >
                            kasana
                        </span>
                        <span
                            style={{
                                fontSize: 9,
                                fontWeight: 600,
                                color: T.terracotta[500],
                                background: `${T.terracotta[500]}15`,
                                padding: '2px 7px',
                                borderRadius: 4,
                                textTransform: 'uppercase',
                                letterSpacing: 0.5,
                            }}
                        >
                            Beta
                        </span>
                    </div>

                    {/* Desktop nav */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 32,
                        }}
                        className="desktop-nav"
                    >
                        <a
                            href="#features"
                            style={{
                                fontSize: 13,
                                color: T.stone[400],
                                fontWeight: 500,
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.color = T.stone[200])
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.color = T.stone[400])
                            }
                        >
                            Features
                        </a>
                        <a
                            href="#how-it-works"
                            style={{
                                fontSize: 13,
                                color: T.stone[400],
                                fontWeight: 500,
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.color = T.stone[200])
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.color = T.stone[400])
                            }
                        >
                            How it works
                        </a>
                        <a
                            href="#pricing"
                            style={{
                                fontSize: 13,
                                color: T.stone[400],
                                fontWeight: 500,
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.color = T.stone[200])
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.color = T.stone[400])
                            }
                        >
                            Pricing
                        </a>
                        <a
                            href="#faq"
                            style={{
                                fontSize: 13,
                                color: T.stone[400],
                                fontWeight: 500,
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={(e) =>
                                (e.target.style.color = T.stone[200])
                            }
                            onMouseLeave={(e) =>
                                (e.target.style.color = T.stone[400])
                            }
                        >
                            FAQ
                        </a>
                        <a
                            href="#waitlist"
                            style={{
                                ...btnPrimary,
                                padding: '9px 20px',
                                fontSize: 13,
                                borderRadius: 10,
                            }}
                        >
                            Join waitlist
                        </a>
                    </div>
                </div>
            </nav>

            {/* ═══ HERO ═══ */}
            <section
                style={{
                    position: 'relative',
                    overflow: 'hidden',
                    padding: '80px 0 40px',
                }}
            >
                <HeroGlow />
                <div
                    style={{ ...sectionStyle, position: 'relative', zIndex: 1 }}
                >
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr',
                            gap: 48,
                            alignItems: 'center',
                        }}
                    >
                        {/* Text */}
                        <div
                            style={{
                                textAlign: 'center',
                                maxWidth: 720,
                                margin: '0 auto',
                            }}
                        >
                            <FadeIn>
                                <div
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        background: `${T.terracotta[500]}10`,
                                        border: `1px solid ${T.terracotta[500]}20`,
                                        borderRadius: 100,
                                        padding: '6px 14px',
                                        marginBottom: 24,
                                    }}
                                >
                                    <SparkleSmall />
                                    <span
                                        style={{
                                            fontSize: 12,
                                            color: T.terracotta[400],
                                            fontWeight: 500,
                                        }}
                                    >
                                        AI-powered setup in 2 minutes
                                    </span>
                                </div>
                            </FadeIn>

                            <FadeIn delay={0.1}>
                                <h1
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: 'clamp(36px, 6vw, 64px)',
                                        fontWeight: 800,
                                        lineHeight: 1.08,
                                        marginBottom: 20,
                                        letterSpacing: '-0.025em',
                                    }}
                                >
                                    Your home,{' '}
                                    <span
                                        style={{
                                            background: `linear-gradient(135deg, ${T.terracotta[400]}, ${T.terracotta[500]})`,
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                        }}
                                    >
                                        finally organized
                                    </span>
                                </h1>
                            </FadeIn>

                            <FadeIn delay={0.2}>
                                <p
                                    style={{
                                        fontSize: 'clamp(16px, 2vw, 19px)',
                                        color: T.stone[400],
                                        lineHeight: 1.65,
                                        marginBottom: 12,
                                        maxWidth: 560,
                                        margin: '0 auto 32px',
                                    }}
                                >
                                    A cleaner home. Chores split fairly. Kids
                                    learning responsibility. Kasana makes it
                                    happen — no spreadsheets, no arguments, no
                                    guesswork.
                                </p>
                            </FadeIn>

                            {/* Waitlist form */}
                            <FadeIn delay={0.3}>
                                <div
                                    id="waitlist"
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                    }}
                                >
                                    {!submitted ? (
                                        <div
                                            style={{
                                                display: 'flex',
                                                gap: 8,
                                                width: '100%',
                                                maxWidth: 440,
                                                flexWrap: 'wrap',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) =>
                                                    setEmail(e.target.value)
                                                }
                                                onKeyDown={(e) =>
                                                    e.key === 'Enter' &&
                                                    handleSubmit()
                                                }
                                                placeholder="you@email.com"
                                                style={{
                                                    flex: '1 1 240px',
                                                    padding: '14px 16px',
                                                    background: T.stone[900],
                                                    border: `1px solid ${T.stone[700]}`,
                                                    borderRadius: 12,
                                                    color: T.stone[200],
                                                    fontSize: 15,
                                                    fontFamily:
                                                        "'Plus Jakarta Sans', sans-serif",
                                                    outline: 'none',
                                                    transition:
                                                        'border-color 0.2s',
                                                }}
                                                onFocus={(e) =>
                                                    (e.target.style.borderColor =
                                                        T.terracotta[500])
                                                }
                                                onBlur={(e) =>
                                                    (e.target.style.borderColor =
                                                        T.stone[700])
                                                }
                                            />
                                            <button
                                                onClick={handleSubmit}
                                                style={{
                                                    ...btnPrimary,
                                                    flexShrink: 0,
                                                    whiteSpace: 'nowrap',
                                                }}
                                            >
                                                Join waitlist <ArrowRight />
                                            </button>
                                        </div>
                                    ) : (
                                        <div
                                            style={{
                                                background: `${T.sage[400]}10`,
                                                border: `1px solid ${T.sage[400]}30`,
                                                borderRadius: 12,
                                                padding: '14px 24px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 10,
                                            }}
                                        >
                                            <CheckIcon color={T.sage[400]} />
                                            <span
                                                style={{
                                                    color: T.sage[300],
                                                    fontSize: 14,
                                                    fontWeight: 500,
                                                }}
                                            >
                                                You're on the list! We'll reach
                                                out when Kasana is ready.
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </FadeIn>

                            <FadeIn delay={0.4}>
                                <p
                                    style={{
                                        fontSize: 12,
                                        color: T.stone[600],
                                        marginTop: 14,
                                    }}
                                >
                                    Free to use. No spam. Unsubscribe anytime.
                                </p>
                            </FadeIn>
                        </div>
                    </div>

                    {/* Dashboard mockup */}
                    <FadeIn
                        delay={0.5}
                        style={{
                            marginTop: 56,
                            maxWidth: 680,
                            margin: '56px auto 0',
                        }}
                    >
                        <DashboardMock />
                    </FadeIn>
                </div>
            </section>

            {/* ═══ BENEFIT PILLARS (new messaging: benefits, not features) ═══ */}
            <section style={{ padding: '96px 0 0', position: 'relative' }}>
                <div style={sectionStyle}>
                    <FadeIn>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns:
                                    'repeat(auto-fit, minmax(240px, 1fr))',
                                gap: 24,
                                textAlign: 'center',
                            }}
                        >
                            {[
                                {
                                    emoji: '🏠',
                                    title: 'An organized home',
                                    desc: 'Every room covered, every task scheduled. Nothing falls through the cracks.',
                                },
                                {
                                    emoji: '⚖️',
                                    title: 'Chores split fairly',
                                    desc: 'Balanced task distribution so no one carries more than their share.',
                                },
                                {
                                    emoji: '⭐',
                                    title: 'Kids who help out',
                                    desc: 'Age-appropriate tasks help children build habits and take ownership.',
                                },
                            ].map((p, i) => (
                                <div key={i} style={{ padding: '24px 16px' }}>
                                    <span
                                        style={{
                                            fontSize: 32,
                                            display: 'block',
                                            marginBottom: 12,
                                        }}
                                    >
                                        {p.emoji}
                                    </span>
                                    <h3
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: 18,
                                            fontWeight: 600,
                                            marginBottom: 8,
                                            color: T.stone[100],
                                        }}
                                    >
                                        {p.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontSize: 14,
                                            color: T.stone[400],
                                            lineHeight: 1.6,
                                            margin: 0,
                                        }}
                                    >
                                        {p.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* ═══ FEATURES ═══ */}
            <section id="features" style={{ padding: '96px 0' }}>
                <div style={sectionStyle}>
                    <FadeIn>
                        <div style={{ textAlign: 'center', marginBottom: 56 }}>
                            <p
                                style={{
                                    fontSize: 12,
                                    fontWeight: 600,
                                    color: T.sage[400],
                                    textTransform: 'uppercase',
                                    letterSpacing: 1.5,
                                    marginBottom: 12,
                                }}
                            >
                                How Kasana helps
                            </p>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: 'clamp(28px, 4vw, 40px)',
                                    fontWeight: 700,
                                }}
                            >
                                Everything your household needs
                            </h2>
                        </div>
                    </FadeIn>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns:
                                'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: 16,
                        }}
                    >
                        {[
                            {
                                icon: <HomeIcon />,
                                color: T.terracotta[500],
                                title: 'Personalized cleaning plans',
                                desc: 'Tell Kasana about your home and it builds a complete schedule — tasks, frequencies, and assignments tailored to how you actually live.',
                            },
                            {
                                icon: <UsersIcon />,
                                color: T.sage[400],
                                title: 'Fair task distribution',
                                desc: 'Tasks rotate between household members automatically. No more "I always do the dishes" arguments.',
                            },
                            {
                                icon: <StarKidIcon />,
                                color: T.amber,
                                title: 'Kid Mode',
                                desc: 'Safe, age-appropriate tasks in a playful interface. Kids earn stars and build streaks. Parents stay in control.',
                            },
                            {
                                icon: <FireIcon />,
                                color: T.amber,
                                title: 'Streaks & habits',
                                desc: 'Daily streaks and achievements turn cleaning into a habit. The longer you go, the harder it is to break the chain.',
                            },
                            {
                                icon: <CalendarIcon />,
                                color: T.purple,
                                title: 'Smart scheduling',
                                desc: 'Tasks spread evenly through the week so nothing piles up. Missed something? Kasana adjusts automatically.',
                            },
                            {
                                icon: <ShieldIcon />,
                                color: T.sage[400],
                                title: 'Privacy by design',
                                desc: 'No ads, no data selling. Children never need accounts. Your home data stays yours.',
                            },
                        ].map((f, i) => (
                            <FadeIn key={i} delay={i * 0.08}>
                                <FeatureCard {...f} />
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ HOW IT WORKS ═══ */}
            <section
                id="how-it-works"
                style={{
                    padding: '96px 0',
                    background: `linear-gradient(180deg, ${T.stone[950]} 0%, #0f0d0c 50%, ${T.stone[950]} 100%)`,
                }}
            >
                <div style={sectionStyle}>
                    <FadeIn>
                        <div style={{ textAlign: 'center', marginBottom: 64 }}>
                            <p
                                style={{
                                    fontSize: 12,
                                    fontWeight: 600,
                                    color: T.terracotta[400],
                                    textTransform: 'uppercase',
                                    letterSpacing: 1.5,
                                    marginBottom: 12,
                                }}
                            >
                                How it works
                            </p>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: 'clamp(28px, 4vw, 40px)',
                                    fontWeight: 700,
                                }}
                            >
                                Set up in minutes, not hours
                            </h2>
                        </div>
                    </FadeIn>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns:
                                'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: 32,
                        }}
                    >
                        {[
                            {
                                step: '01',
                                title: 'Describe your home',
                                desc: 'Add your rooms, household members, and preferences. It takes about 90 seconds.',
                            },
                            {
                                step: '02',
                                title: 'Get your plan',
                                desc: 'Kasana generates a complete cleaning schedule — every task, frequency, and assignment personalized to your household.',
                            },
                            {
                                step: '03',
                                title: 'Start cleaning',
                                desc: 'Check off tasks, build streaks, and watch your home stay organized week after week.',
                            },
                        ].map((s, i) => (
                            <FadeIn key={i} delay={i * 0.12}>
                                <div
                                    style={{
                                        background: T.stone[900],
                                        border: `1px solid ${T.stone[800]}`,
                                        borderRadius: 16,
                                        padding: '32px 24px',
                                        position: 'relative',
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily:
                                                "'JetBrains Mono', monospace",
                                            fontSize: 48,
                                            fontWeight: 700,
                                            color: `${T.terracotta[500]}12`,
                                            position: 'absolute',
                                            top: 16,
                                            right: 20,
                                        }}
                                    >
                                        {s.step}
                                    </span>
                                    <span
                                        style={{
                                            fontFamily:
                                                "'JetBrains Mono', monospace",
                                            fontSize: 13,
                                            fontWeight: 600,
                                            color: T.terracotta[500],
                                            marginBottom: 12,
                                            display: 'block',
                                        }}
                                    >
                                        {s.step}
                                    </span>
                                    <h3
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: 19,
                                            fontWeight: 600,
                                            marginBottom: 10,
                                            color: T.stone[100],
                                        }}
                                    >
                                        {s.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontSize: 14,
                                            color: T.stone[400],
                                            lineHeight: 1.65,
                                            margin: 0,
                                        }}
                                    >
                                        {s.desc}
                                    </p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ AI DEMO SECTION ═══ */}
            <section style={{ padding: '96px 0' }}>
                <div style={sectionStyle}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns:
                                'repeat(auto-fit, minmax(340px, 1fr))',
                            gap: 48,
                            alignItems: 'center',
                        }}
                    >
                        {/* Text — benefit led */}
                        <FadeIn>
                            <div>
                                <p
                                    style={{
                                        fontSize: 12,
                                        fontWeight: 600,
                                        color: T.sage[400],
                                        textTransform: 'uppercase',
                                        letterSpacing: 1.5,
                                        marginBottom: 12,
                                    }}
                                >
                                    The magic behind it
                                </p>
                                <h2
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: 'clamp(26px, 3.5vw, 36px)',
                                        fontWeight: 700,
                                        marginBottom: 16,
                                        lineHeight: 1.15,
                                    }}
                                >
                                    Your plan, built by AI
                                    <br />
                                    <span
                                        style={{
                                            color: T.stone[400],
                                            fontWeight: 500,
                                        }}
                                    >
                                        in about 2 minutes
                                    </span>
                                </h2>
                                <p
                                    style={{
                                        fontSize: 15,
                                        color: T.stone[400],
                                        lineHeight: 1.7,
                                        marginBottom: 24,
                                    }}
                                >
                                    No templates, no guesswork. Kasana's AI
                                    analyzes your home, your family, and your
                                    standards — then builds a schedule that
                                    actually fits your life.
                                </p>
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 14,
                                    }}
                                >
                                    {[
                                        'Personalized to your rooms, family size, and preferences',
                                        'Age-appropriate tasks assigned automatically for kids',
                                        'Fair rotation so everyone contributes equally',
                                        'Fully editable — adjust anything after generation',
                                    ].map((item, i) => (
                                        <div
                                            key={i}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'flex-start',
                                                gap: 10,
                                            }}
                                        >
                                            <div
                                                style={{
                                                    marginTop: 2,
                                                    flexShrink: 0,
                                                }}
                                            >
                                                <CheckIcon
                                                    color={T.terracotta[500]}
                                                />
                                            </div>
                                            <span
                                                style={{
                                                    fontSize: 14,
                                                    color: T.stone[300],
                                                    lineHeight: 1.5,
                                                }}
                                            >
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>

                        {/* Terminal mock */}
                        <FadeIn delay={0.2}>
                            <div
                                style={{
                                    background: T.stone[900],
                                    border: `1px solid ${T.stone[800]}`,
                                    borderRadius: 16,
                                    padding: 24,
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: 12,
                                    color: T.stone[500],
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 8,
                                        marginBottom: 16,
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 10,
                                            height: 10,
                                            borderRadius: '50%',
                                            background: '#dc4a4a',
                                        }}
                                    />
                                    <div
                                        style={{
                                            width: 10,
                                            height: 10,
                                            borderRadius: '50%',
                                            background: '#e9a23b',
                                        }}
                                    />
                                    <div
                                        style={{
                                            width: 10,
                                            height: 10,
                                            borderRadius: '50%',
                                            background: '#5a7d5d',
                                        }}
                                    />
                                    <span
                                        style={{
                                            marginLeft: 8,
                                            fontSize: 11,
                                            color: T.stone[600],
                                        }}
                                    >
                                        kasana — plan generator
                                    </span>
                                </div>
                                <div style={{ lineHeight: 2.2 }}>
                                    <span style={{ color: T.stone[600] }}>
                                        →
                                    </span>{' '}
                                    <span style={{ color: T.sage[400] }}>
                                        Analyzing
                                    </span>{' '}
                                    3BR apartment, family of 4...
                                    <br />
                                    <span style={{ color: T.stone[600] }}>
                                        →
                                    </span>{' '}
                                    <span style={{ color: T.sage[400] }}>
                                        Generating
                                    </span>{' '}
                                    tasks for 7 rooms...
                                    <br />
                                    <span style={{ color: T.stone[600] }}>
                                        →
                                    </span>{' '}
                                    <span style={{ color: T.sage[400] }}>
                                        Assigning
                                    </span>{' '}
                                    age-appropriate tasks...
                                    <br />
                                    <br />
                                    <span style={{ color: T.terracotta[500] }}>
                                        ✓
                                    </span>{' '}
                                    <span style={{ color: T.terracotta[400] }}>
                                        Kitchen
                                    </span>{' '}
                                    — 8 tasks
                                    <br />
                                    <span style={{ color: T.terracotta[500] }}>
                                        ✓
                                    </span>{' '}
                                    <span style={{ color: T.terracotta[400] }}>
                                        Bathrooms (×2)
                                    </span>{' '}
                                    — 12 tasks
                                    <br />
                                    <span style={{ color: T.terracotta[500] }}>
                                        ✓
                                    </span>{' '}
                                    <span style={{ color: T.terracotta[400] }}>
                                        Bedrooms (×3)
                                    </span>{' '}
                                    — 9 tasks
                                    <br />
                                    <span style={{ color: T.terracotta[500] }}>
                                        ✓
                                    </span>{' '}
                                    <span style={{ color: T.terracotta[400] }}>
                                        Living Room
                                    </span>{' '}
                                    — 5 tasks
                                    <br />
                                    <br />
                                    <span style={{ color: T.stone[600] }}>
                                        ━━━━━━━━━━━━━━━━━━━━━━━━━━━
                                    </span>
                                    <br />
                                    <span style={{ color: T.sage[300] }}>
                                        ✨ Plan ready!
                                    </span>{' '}
                                    <span style={{ color: T.stone[400] }}>
                                        34 tasks · 4 members · ~3.5 hrs/week
                                    </span>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* ═══ PRICING ═══ */}
            <section
                id="pricing"
                style={{
                    padding: '96px 0',
                    background: `linear-gradient(180deg, ${T.stone[950]} 0%, #0f0d0c 50%, ${T.stone[950]} 100%)`,
                }}
            >
                <div style={sectionStyle}>
                    <FadeIn>
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <p
                                style={{
                                    fontSize: 12,
                                    fontWeight: 600,
                                    color: T.terracotta[400],
                                    textTransform: 'uppercase',
                                    letterSpacing: 1.5,
                                    marginBottom: 12,
                                }}
                            >
                                Pricing
                            </p>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: 'clamp(28px, 4vw, 40px)',
                                    fontWeight: 700,
                                    marginBottom: 16,
                                }}
                            >
                                Start free, upgrade when you're ready
                            </h2>
                            <p
                                style={{
                                    fontSize: 15,
                                    color: T.stone[400],
                                    marginBottom: 28,
                                    maxWidth: 480,
                                    margin: '0 auto 28px',
                                }}
                            >
                                No hidden fees. No ads. No data selling. Ever.
                            </p>
                            <PricingToggle
                                annual={annual}
                                setAnnual={setAnnual}
                            />
                        </div>
                    </FadeIn>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns:
                                'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: 20,
                            maxWidth: 720,
                            margin: '0 auto',
                        }}
                    >
                        {/* Free tier */}
                        <FadeIn delay={0.1}>
                            <div
                                style={{
                                    background: T.stone[900],
                                    border: `1px solid ${T.stone[800]}`,
                                    borderRadius: 20,
                                    padding: 32,
                                }}
                            >
                                <h3
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: 22,
                                        fontWeight: 600,
                                        marginBottom: 4,
                                    }}
                                >
                                    Free
                                </h3>
                                <p
                                    style={{
                                        fontSize: 13,
                                        color: T.stone[500],
                                        marginBottom: 20,
                                    }}
                                >
                                    For one household
                                </p>
                                <div style={{ marginBottom: 24 }}>
                                    <span
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: 40,
                                            fontWeight: 800,
                                        }}
                                    >
                                        $0
                                    </span>
                                    <span
                                        style={{
                                            fontSize: 14,
                                            color: T.stone[500],
                                        }}
                                    >
                                        /forever
                                    </span>
                                </div>
                                <button
                                    style={{
                                        ...btnSecondary,
                                        width: '100%',
                                        justifyContent: 'center',
                                        marginBottom: 28,
                                    }}
                                >
                                    Get started
                                </button>
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 12,
                                    }}
                                >
                                    {[
                                        '1 household, unlimited members',
                                        'AI-generated cleaning plan',
                                        'Streaks & achievements',
                                        'Kid Mode',
                                        '1 plan regeneration / month',
                                    ].map((f, i) => (
                                        <div
                                            key={i}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 10,
                                            }}
                                        >
                                            <CheckIcon color={T.stone[400]} />
                                            <span
                                                style={{
                                                    fontSize: 13,
                                                    color: T.stone[300],
                                                }}
                                            >
                                                {f}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>

                        {/* Plus tier */}
                        <FadeIn delay={0.2}>
                            <div
                                style={{
                                    background: T.stone[900],
                                    border: `1px solid ${T.terracotta[500]}40`,
                                    borderRadius: 20,
                                    padding: 32,
                                    position: 'relative',
                                }}
                            >
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: -12,
                                        left: 24,
                                        background: T.terracotta[500],
                                        color: '#fff',
                                        padding: '4px 14px',
                                        borderRadius: 100,
                                        fontSize: 11,
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: 0.5,
                                    }}
                                >
                                    Popular
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontSize: 22,
                                        fontWeight: 600,
                                        marginBottom: 4,
                                    }}
                                >
                                    Plus
                                </h3>
                                <p
                                    style={{
                                        fontSize: 13,
                                        color: T.stone[500],
                                        marginBottom: 20,
                                    }}
                                >
                                    For power users
                                </p>
                                <div style={{ marginBottom: 24 }}>
                                    <span
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontSize: 40,
                                            fontWeight: 800,
                                            color: T.terracotta[400],
                                        }}
                                    >
                                        ${annual ? '4.17' : '5'}
                                    </span>
                                    <span
                                        style={{
                                            fontSize: 14,
                                            color: T.stone[500],
                                        }}
                                    >
                                        /month
                                    </span>
                                    {annual && (
                                        <span
                                            style={{
                                                display: 'block',
                                                fontSize: 12,
                                                color: T.stone[500],
                                                marginTop: 4,
                                            }}
                                        >
                                            $50/year billed annually
                                        </span>
                                    )}
                                </div>
                                <button
                                    style={{
                                        ...btnPrimary,
                                        width: '100%',
                                        justifyContent: 'center',
                                        marginBottom: 28,
                                    }}
                                >
                                    Upgrade to Plus
                                </button>
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 12,
                                    }}
                                >
                                    {[
                                        'Everything in Free',
                                        'Multiple households',
                                        'Unlimited plan regenerations',
                                        'Smart AI suggestions',
                                        'Priority support',
                                    ].map((f, i) => (
                                        <div
                                            key={i}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 10,
                                            }}
                                        >
                                            <CheckIcon
                                                color={T.terracotta[400]}
                                            />
                                            <span
                                                style={{
                                                    fontSize: 13,
                                                    color: T.stone[300],
                                                }}
                                            >
                                                {f}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* ═══ FAQ ═══ */}
            <section id="faq" style={{ padding: '96px 0' }}>
                <div style={{ ...sectionStyle, maxWidth: 680 }}>
                    <FadeIn>
                        <div style={{ textAlign: 'center', marginBottom: 48 }}>
                            <h2
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontSize: 'clamp(28px, 4vw, 36px)',
                                    fontWeight: 700,
                                }}
                            >
                                Questions? Answers.
                            </h2>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <div>
                            <FaqItem
                                q="How does Kasana create my cleaning plan?"
                                a="During setup, you tell Kasana about your rooms, household members, and cleaning preferences. Our AI analyzes this and generates a complete schedule — every task, frequency, and assignment personalized to your home. The whole process takes about 2 minutes."
                            />
                            <FaqItem
                                q="Is Kasana really free?"
                                a="Yes. The free tier includes one household, unlimited members, AI plan generation, streaks, achievements, and Kid Mode. We offer a Plus tier ($5/month) for power users who want multiple households and advanced AI features. No ads, no data selling, ever."
                            />
                            <FaqItem
                                q="Is it safe for my kids?"
                                a="Absolutely. Children under 13 never need accounts — they get a 'Managed Profile' controlled entirely by parents. Kid Mode shows only age-appropriate tasks in a simplified, friendly interface. No email, no login, no social features for children."
                            />
                            <FaqItem
                                q="Can I share tasks with my partner or roommates?"
                                a="Yes! Add household members during setup or anytime after. Assign tasks, set up rotations for fair distribution, and everyone sees their own task list. Members can join with their own account or be managed by the household admin."
                            />
                            <FaqItem
                                q="What if I don't like the AI-generated plan?"
                                a="It's fully editable. Add tasks, remove them, change frequencies, reassign members — the AI gets you started, but it's your plan to customize. Free users can regenerate once a month; Plus users get unlimited regenerations."
                            />
                            <FaqItem
                                q="What languages does Kasana support?"
                                a="English and Portuguese at launch, with more languages planned."
                            />
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* ═══ FINAL CTA ═══ */}
            <section
                style={{
                    padding: '96px 0',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                            'radial-gradient(ellipse at center, rgba(220,112,70,0.06) 0%, transparent 70%)',
                        pointerEvents: 'none',
                    }}
                />
                <div
                    style={{
                        ...sectionStyle,
                        textAlign: 'center',
                        position: 'relative',
                    }}
                >
                    <FadeIn>
                        <h2
                            style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontSize: 'clamp(28px, 4vw, 42px)',
                                fontWeight: 700,
                                marginBottom: 16,
                            }}
                        >
                            Ready for a home that runs itself?
                        </h2>
                        <p
                            style={{
                                fontSize: 16,
                                color: T.stone[400],
                                marginBottom: 32,
                                maxWidth: 440,
                                margin: '0 auto 32px',
                            }}
                        >
                            Join the waitlist and be the first to try Kasana
                            when we launch.
                        </p>
                        <a
                            href="#waitlist"
                            style={{
                                ...btnPrimary,
                                fontSize: 16,
                                padding: '16px 32px',
                            }}
                        >
                            Join the waitlist <ArrowRight size={18} />
                        </a>
                    </FadeIn>
                </div>
            </section>

            {/* ═══ FOOTER ═══ */}
            <footer
                style={{
                    borderTop: `1px solid ${T.stone[800]}`,
                    padding: '48px 0',
                }}
            >
                <div
                    style={{
                        ...sectionStyle,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 20,
                    }}
                >
                    <div>
                        <span
                            style={{
                                fontFamily: "'Outfit', sans-serif",
                                fontSize: 18,
                                fontWeight: 700,
                            }}
                        >
                            kasana
                        </span>
                        <p
                            style={{
                                fontSize: 12,
                                color: T.stone[600],
                                marginTop: 6,
                            }}
                        >
                            Your home, finally organized.
                        </p>
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 24,
                        }}
                    >
                        <span
                            style={{
                                fontSize: 13,
                                color: T.stone[500],
                                cursor: 'pointer',
                            }}
                        >
                            Privacy
                        </span>
                        <span
                            style={{
                                fontSize: 13,
                                color: T.stone[500],
                                cursor: 'pointer',
                            }}
                        >
                            Terms
                        </span>
                        <div
                            style={{
                                display: 'flex',
                                gap: 4,
                                background: T.stone[900],
                                border: `1px solid ${T.stone[800]}`,
                                borderRadius: 8,
                                padding: 2,
                            }}
                        >
                            <button
                                style={{
                                    padding: '4px 10px',
                                    borderRadius: 6,
                                    border: 'none',
                                    background: T.stone[700],
                                    color: T.stone[200],
                                    fontSize: 12,
                                    fontWeight: 500,
                                    cursor: 'pointer',
                                    fontFamily:
                                        "'Plus Jakarta Sans', sans-serif",
                                }}
                            >
                                EN
                            </button>
                            <button
                                style={{
                                    padding: '4px 10px',
                                    borderRadius: 6,
                                    border: 'none',
                                    background: 'transparent',
                                    color: T.stone[500],
                                    fontSize: 12,
                                    fontWeight: 500,
                                    cursor: 'pointer',
                                    fontFamily:
                                        "'Plus Jakarta Sans', sans-serif",
                                }}
                            >
                                PT
                            </button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
