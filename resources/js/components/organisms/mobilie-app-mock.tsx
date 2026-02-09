import { useEffect, useState } from 'react';

// ─── App Mockup Component ────────────────────────────────────────────
// Drop this into your hero section next to the headline.
// Self-contained — no external dependencies beyond React.

export default function KasanaMobileAppMockup() {
    const [progress, setProgress] = useState(0);
    const [showTasks, setShowTasks] = useState(false);
    const [completedAnim, setCompletedAnim] = useState(-1);

    useEffect(() => {
        const t1 = setTimeout(() => setProgress(73), 600);
        const t2 = setTimeout(() => setShowTasks(true), 300);
        const t3 = setTimeout(() => setCompletedAnim(0), 900);
        const t4 = setTimeout(() => setCompletedAnim(1), 1200);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
            clearTimeout(t4);
        };
    }, []);

    const tasks = [
        {
            name: 'Clean kitchen counters',
            room: 'Kitchen',
            time: '10 min',
            done: true,
            emoji: '🍳',
        },
        {
            name: 'Vacuum living room',
            room: 'Living Room',
            time: '15 min',
            done: true,
            emoji: '🛋️',
        },
        {
            name: 'Wipe bathroom mirrors',
            room: 'Bathroom',
            time: '5 min',
            done: false,
            emoji: '🛁',
        },
        {
            name: 'Make all beds',
            room: 'Bedrooms',
            time: '8 min',
            done: false,
            emoji: '🛏️',
        },
        {
            name: 'Take out recycling',
            room: 'General',
            time: '3 min',
            done: false,
            emoji: '♻️',
        },
    ];

    const circumference = 2 * Math.PI * 38;
    const strokeDasharray = `${(progress / 100) * circumference} ${circumference}`;

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '20px 0',
            }}
        >
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        @keyframes mockFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes taskSlideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
        @keyframes streakPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
        @keyframes ringGlow { 0%, 100% { filter: drop-shadow(0 0 4px rgba(220,112,70,0.2)); } 50% { filter: drop-shadow(0 0 8px rgba(220,112,70,0.4)); } }
      `}</style>

            {/* Phone Frame */}
            <div
                style={{
                    width: 300,
                    background:
                        'linear-gradient(180deg, #141211 0%, #1c1917 4%, #1c1917 96%, #141211 100%)',
                    borderRadius: 40,
                    border: '2px solid #292524',
                    boxShadow: `
          0 30px 80px rgba(0,0,0,0.6),
          0 0 0 1px rgba(255,255,255,0.03) inset,
          0 0 100px rgba(220,112,70,0.04)
        `,
                    overflow: 'hidden',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    animation: 'mockFloat 6s ease-in-out infinite',
                    position: 'relative',
                }}
            >
                {/* Notch */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 120,
                        height: 28,
                        background: '#0c0a09',
                        borderRadius: '0 0 18px 18px',
                        zIndex: 10,
                    }}
                >
                    <div
                        style={{
                            width: 60,
                            height: 4,
                            background: '#292524',
                            borderRadius: 2,
                            position: 'absolute',
                            bottom: 8,
                            left: '50%',
                            transform: 'translateX(-50%)',
                        }}
                    />
                </div>

                {/* Screen Content */}
                <div style={{ padding: '36px 0 0' }}>
                    {/* Status bar */}
                    <div
                        style={{
                            padding: '4px 24px 0',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 8,
                        }}
                    >
                        <span
                            style={{
                                fontSize: 12,
                                color: '#78716c',
                                fontFamily: "'JetBrains Mono', monospace",
                                fontWeight: 500,
                            }}
                        >
                            9:41
                        </span>
                        <div
                            style={{
                                display: 'flex',
                                gap: 5,
                                alignItems: 'center',
                            }}
                        >
                            <svg
                                width="14"
                                height="10"
                                viewBox="0 0 14 10"
                                fill="none"
                            >
                                <rect
                                    x="0"
                                    y="6"
                                    width="2.5"
                                    height="4"
                                    rx="0.5"
                                    fill="#78716c"
                                />
                                <rect
                                    x="3.5"
                                    y="4"
                                    width="2.5"
                                    height="6"
                                    rx="0.5"
                                    fill="#78716c"
                                />
                                <rect
                                    x="7"
                                    y="2"
                                    width="2.5"
                                    height="8"
                                    rx="0.5"
                                    fill="#78716c"
                                />
                                <rect
                                    x="10.5"
                                    y="0"
                                    width="2.5"
                                    height="10"
                                    rx="0.5"
                                    fill="#78716c"
                                />
                            </svg>
                            <div
                                style={{
                                    width: 20,
                                    height: 10,
                                    border: '1.5px solid #78716c',
                                    borderRadius: 3,
                                    position: 'relative',
                                    marginLeft: 2,
                                }}
                            >
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: 1.5,
                                        top: 1.5,
                                        bottom: 1.5,
                                        width: '65%',
                                        background: '#7a9a7d',
                                        borderRadius: 1,
                                    }}
                                />
                                <div
                                    style={{
                                        position: 'absolute',
                                        right: -4,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        width: 2,
                                        height: 5,
                                        background: '#78716c',
                                        borderRadius: '0 1px 1px 0',
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Header with greeting and streak */}
                    <div style={{ padding: '12px 20px 16px' }}>
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                            }}
                        >
                            <div>
                                <p
                                    style={{
                                        fontSize: 12,
                                        color: '#78716c',
                                        margin: '0 0 3px',
                                        fontWeight: 500,
                                    }}
                                >
                                    Good morning ☀️
                                </p>
                                <h3
                                    style={{
                                        fontSize: 20,
                                        fontFamily: "'Outfit', sans-serif",
                                        fontWeight: 700,
                                        color: '#f5f5f4',
                                        margin: 0,
                                    }}
                                >
                                    Today's Tasks
                                </h3>
                            </div>

                            {/* Streak badge */}
                            <div
                                style={{
                                    background:
                                        'linear-gradient(145deg, rgba(245,158,11,0.14), rgba(245,158,11,0.04))',
                                    borderRadius: 14,
                                    padding: '8px 14px',
                                    textAlign: 'center',
                                    border: '1px solid rgba(245,158,11,0.18)',
                                    animation:
                                        'streakPulse 3s ease-in-out infinite',
                                }}
                            >
                                <div
                                    style={{
                                        fontSize: 18,
                                        fontFamily: "'Outfit', sans-serif",
                                        fontWeight: 800,
                                        color: '#f59e0b',
                                        lineHeight: 1,
                                    }}
                                >
                                    🔥 14
                                </div>
                                <div
                                    style={{
                                        fontSize: 9,
                                        color: '#f59e0b',
                                        opacity: 0.6,
                                        fontWeight: 600,
                                        marginTop: 2,
                                        letterSpacing: '0.3px',
                                    }}
                                >
                                    DAY STREAK
                                </div>
                            </div>
                        </div>

                        {/* Progress section */}
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 16,
                                marginTop: 18,
                                background: 'rgba(12,10,9,0.5)',
                                borderRadius: 16,
                                padding: '14px 16px',
                                border: '1px solid rgba(41,37,36,0.5)',
                            }}
                        >
                            {/* Progress Ring */}
                            <div
                                style={{
                                    position: 'relative',
                                    width: 58,
                                    height: 58,
                                    flexShrink: 0,
                                    animation:
                                        'ringGlow 4s ease-in-out infinite',
                                }}
                            >
                                <svg
                                    width="58"
                                    height="58"
                                    viewBox="0 0 84 84"
                                    style={{ transform: 'rotate(-90deg)' }}
                                >
                                    <circle
                                        cx="42"
                                        cy="42"
                                        r="38"
                                        stroke="#292524"
                                        strokeWidth="6"
                                        fill="none"
                                    />
                                    <circle
                                        cx="42"
                                        cy="42"
                                        r="38"
                                        stroke="url(#progressGrad)"
                                        strokeWidth="6"
                                        fill="none"
                                        strokeDasharray={strokeDasharray}
                                        strokeLinecap="round"
                                        style={{
                                            transition:
                                                'stroke-dasharray 1.8s cubic-bezier(0.4,0,0.2,1)',
                                        }}
                                    />
                                    <defs>
                                        <linearGradient
                                            id="progressGrad"
                                            x1="0"
                                            y1="0"
                                            x2="1"
                                            y2="1"
                                        >
                                            <stop
                                                offset="0%"
                                                stopColor="#dc7046"
                                            />
                                            <stop
                                                offset="100%"
                                                stopColor="#e8926f"
                                            />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <span
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 16,
                                        fontFamily:
                                            "'JetBrains Mono', monospace",
                                        fontWeight: 600,
                                        color: '#f5f5f4',
                                    }}
                                >
                                    {progress}%
                                </span>
                            </div>

                            <div>
                                <p
                                    style={{
                                        fontSize: 14,
                                        color: '#f5f5f4',
                                        margin: '0 0 3px',
                                        fontWeight: 600,
                                    }}
                                >
                                    Almost there!
                                </p>
                                <p
                                    style={{
                                        fontSize: 12,
                                        color: '#78716c',
                                        margin: '0 0 6px',
                                    }}
                                >
                                    2 of 5 tasks completed
                                </p>
                                <div
                                    style={{
                                        display: 'flex',
                                        gap: 3,
                                    }}
                                >
                                    {[true, true, false, false, false].map(
                                        (done, i) => (
                                            <div
                                                key={i}
                                                style={{
                                                    width: 32,
                                                    height: 4,
                                                    borderRadius: 2,
                                                    background: done
                                                        ? '#dc7046'
                                                        : '#292524',
                                                    transition:
                                                        'background 0.6s',
                                                    transitionDelay: `${i * 0.2}s`,
                                                }}
                                            />
                                        ),
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Task List */}
                    <div style={{ padding: '0 12px 20px' }}>
                        {/* Section label */}
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0 8px',
                                marginBottom: 8,
                            }}
                        >
                            <span
                                style={{
                                    fontSize: 11,
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.8px',
                                    color: '#57534e',
                                    fontFamily: "'Outfit', sans-serif",
                                }}
                            >
                                Tasks
                            </span>
                            <span
                                style={{
                                    fontSize: 11,
                                    color: '#dc7046',
                                    fontWeight: 600,
                                }}
                            >
                                View all →
                            </span>
                        </div>

                        {tasks.map((t, i) => {
                            const isAnimated = completedAnim >= i && t.done;
                            return (
                                <div
                                    key={i}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 12,
                                        padding: '10px 12px',
                                        background: t.done
                                            ? 'rgba(122,154,125,0.04)'
                                            : 'transparent',
                                        borderRadius: 14,
                                        marginBottom: 2,
                                        opacity: showTasks ? 1 : 0,
                                        transform: showTasks
                                            ? 'translateX(0)'
                                            : 'translateX(-12px)',
                                        transition: `all 0.4s cubic-bezier(0.4,0,0.2,1)`,
                                        transitionDelay: `${i * 0.08}s`,
                                    }}
                                >
                                    {/* Checkbox */}
                                    <div
                                        style={{
                                            width: 24,
                                            height: 24,
                                            borderRadius: '50%',
                                            flexShrink: 0,
                                            border: t.done
                                                ? 'none'
                                                : '2px solid #44403c',
                                            background: t.done
                                                ? 'linear-gradient(135deg, #5a7d5d, #7a9a7d)'
                                                : 'transparent',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transform: isAnimated
                                                ? 'scale(1)'
                                                : t.done
                                                  ? 'scale(0.8)'
                                                  : 'scale(1)',
                                            transition:
                                                'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                                        }}
                                    >
                                        {t.done && (
                                            <svg
                                                width="12"
                                                height="12"
                                                viewBox="0 0 12 12"
                                            >
                                                <path
                                                    d="M3 6L5 8L9 4"
                                                    stroke="#fff"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        )}
                                    </div>

                                    {/* Task info */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <p
                                            style={{
                                                fontSize: 13,
                                                margin: 0,
                                                fontWeight: 500,
                                                color: t.done
                                                    ? '#78716c'
                                                    : '#f5f5f4',
                                                textDecoration: t.done
                                                    ? 'line-through'
                                                    : 'none',
                                                textDecorationColor: '#57534e',
                                            }}
                                        >
                                            {t.name}
                                        </p>
                                        <p
                                            style={{
                                                fontSize: 11,
                                                color: '#57534e',
                                                margin: '2px 0 0',
                                            }}
                                        >
                                            {t.emoji} {t.room} · {t.time}
                                        </p>
                                    </div>

                                    {/* Time badge for incomplete tasks */}
                                    {!t.done && (
                                        <div
                                            style={{
                                                fontSize: 10,
                                                color: '#78716c',
                                                background: '#292524',
                                                padding: '3px 8px',
                                                borderRadius: 6,
                                                fontFamily:
                                                    "'JetBrains Mono', monospace",
                                                fontWeight: 500,
                                                flexShrink: 0,
                                            }}
                                        >
                                            {t.time}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Bottom nav bar */}
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-around',
                            alignItems: 'center',
                            padding: '10px 16px 16px',
                            borderTop: '1px solid #1c1917',
                            background: 'rgba(12,10,9,0.8)',
                            backdropFilter: 'blur(10px)',
                        }}
                    >
                        {[
                            {
                                label: 'Home',
                                active: true,
                                icon: (
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                    >
                                        <path
                                            d="M3 8L10 3L17 8V16C17 16.6 16.6 17 16 17H4C3.4 17 3 16.6 3 16V8Z"
                                            stroke={
                                                true ? '#dc7046' : '#57534e'
                                            }
                                            strokeWidth="1.5"
                                            strokeLinejoin="round"
                                            fill={
                                                true
                                                    ? 'rgba(220,112,70,0.1)'
                                                    : 'none'
                                            }
                                        />
                                    </svg>
                                ),
                            },
                            {
                                label: 'Tasks',
                                active: false,
                                icon: (
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                    >
                                        <rect
                                            x="3"
                                            y="3"
                                            width="14"
                                            height="14"
                                            rx="3"
                                            stroke="#57534e"
                                            strokeWidth="1.5"
                                        />
                                        <path
                                            d="M7 10L9 12L13 8"
                                            stroke="#57534e"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                ),
                            },
                            {
                                label: 'Family',
                                active: false,
                                icon: (
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                    >
                                        <circle
                                            cx="8"
                                            cy="7"
                                            r="2.5"
                                            stroke="#57534e"
                                            strokeWidth="1.5"
                                        />
                                        <circle
                                            cx="13"
                                            cy="7"
                                            r="2"
                                            stroke="#57534e"
                                            strokeWidth="1.2"
                                            opacity="0.6"
                                        />
                                        <path
                                            d="M4 16C4 13.5 5.5 12 8 12C10.5 12 12 13.5 12 16"
                                            stroke="#57534e"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                ),
                            },
                            {
                                label: 'Stats',
                                active: false,
                                icon: (
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                    >
                                        <rect
                                            x="3"
                                            y="10"
                                            width="3"
                                            height="7"
                                            rx="1"
                                            stroke="#57534e"
                                            strokeWidth="1.2"
                                        />
                                        <rect
                                            x="8.5"
                                            y="6"
                                            width="3"
                                            height="11"
                                            rx="1"
                                            stroke="#57534e"
                                            strokeWidth="1.2"
                                        />
                                        <rect
                                            x="14"
                                            y="3"
                                            width="3"
                                            height="14"
                                            rx="1"
                                            stroke="#57534e"
                                            strokeWidth="1.2"
                                        />
                                    </svg>
                                ),
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 3,
                                }}
                            >
                                {item.icon}
                                <span
                                    style={{
                                        fontSize: 9,
                                        fontWeight: 600,
                                        color: item.active
                                            ? '#dc7046'
                                            : '#57534e',
                                        letterSpacing: '0.2px',
                                    }}
                                >
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Home indicator */}
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            paddingBottom: 8,
                            paddingTop: 2,
                            background: 'rgba(12,10,9,0.8)',
                        }}
                    >
                        <div
                            style={{
                                width: 100,
                                height: 4,
                                background: '#44403c',
                                borderRadius: 2,
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
