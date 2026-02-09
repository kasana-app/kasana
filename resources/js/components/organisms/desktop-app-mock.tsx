import { useEffect, useState } from 'react';

// ─── Desktop App Mockup Component ────────────────────────────────────────
// Desktop version of Kasana app with dashboard view
// Same color scheme and design language as mobile mockup

export default function KasanaDesktopAppMockup() {
    const [progress, setProgress] = useState(0);
    const [showTasks, setShowTasks] = useState(false);
    const [completedAnim, setCompletedAnim] = useState(-1);

    useEffect(() => {
        const t1 = setTimeout(() => setProgress(40), 600);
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

    const circumference = 2 * Math.PI * 18;
    const strokeDasharray = `${(progress / 100) * circumference} ${circumference}`;

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
            }}
        >
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
        @keyframes desktopFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes taskFadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes checkBounce { 0% { transform: scale(0); } 60% { transform: scale(1.15); } 100% { transform: scale(1); } }
        @keyframes streakGlow { 0%, 100% { opacity: 1; } 50% { opacity: 0.75; } }
      `}</style>

            {/* Browser Window */}
            <div
                style={{
                    width: '100%',
                    maxWidth: 680,
                    background: '#0c0a09',
                    borderRadius: 20,
                    border: '1px solid #292524',
                    boxShadow: `
            0 32px 64px rgba(0,0,0,0.4),
            0 0 0 1px rgba(255,255,255,0.03) inset
          `,
                    overflow: 'hidden',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    animation: 'desktopFloat 6s ease-in-out infinite',
                }}
            >
                {/* Browser Chrome */}
                <div
                    style={{
                        background: '#1c1917',
                        padding: '12px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        borderBottom: '1px solid #292524',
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
                            background: '#292524',
                            borderRadius: 6,
                            padding: '5px 12px',
                            fontSize: 11,
                            color: '#78716c',
                            textAlign: 'center',
                            fontFamily: "'JetBrains Mono', monospace",
                        }}
                    >
                        kasana.app/dashboard
                    </div>
                </div>

                {/* App Content */}
                <div
                    style={{
                        padding: '24px 20px',
                        background: '#0c0a09',
                    }}
                >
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
                                    color: '#78716c',
                                    margin: '0 0 4px',
                                    textTransform: 'uppercase',
                                    letterSpacing: 1,
                                    fontFamily: "'JetBrains Mono', monospace",
                                }}
                            >
                                Monday, Feb 9
                            </p>
                            <h3
                                style={{
                                    fontSize: 18,
                                    fontWeight: 700,
                                    margin: 0,
                                    color: '#f5f5f4',
                                    fontFamily: "'Outfit', sans-serif",
                                }}
                            >
                                Good morning ☀️
                            </h3>
                        </div>
                        <div
                            style={{
                                background: 'rgba(245,158,11,0.08)',
                                border: '1px solid rgba(245,158,11,0.2)',
                                borderRadius: 12,
                                padding: '8px 14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                                animation: 'streakGlow 2s ease-in-out infinite',
                            }}
                        >
                            <span style={{ fontSize: 16 }}>🔥</span>
                            <span
                                style={{
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: 14,
                                    fontWeight: 700,
                                    color: '#f59e0b',
                                }}
                            >
                                14
                            </span>
                            <span
                                style={{
                                    fontSize: 11,
                                    color: '#a8a29e',
                                }}
                            >
                                day streak
                            </span>
                        </div>
                    </div>

                    {/* Progress Card */}
                    <div
                        style={{
                            background: '#1c1917',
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
                            <svg
                                width="44"
                                height="44"
                                viewBox="0 0 44 44"
                                style={{
                                    transform: 'rotate(-90deg)',
                                }}
                            >
                                <circle
                                    cx="22"
                                    cy="22"
                                    r="18"
                                    fill="none"
                                    stroke="#292524"
                                    strokeWidth="4"
                                />
                                <circle
                                    cx="22"
                                    cy="22"
                                    r="18"
                                    fill="none"
                                    stroke="#7a9a7d"
                                    strokeWidth="4"
                                    strokeDasharray={strokeDasharray}
                                    strokeLinecap="round"
                                    style={{
                                        transition:
                                            'stroke-dasharray 0.6s ease',
                                    }}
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
                                    color: '#e7e5e4',
                                    fontFamily: "'JetBrains Mono', monospace",
                                }}
                            >
                                {progress}%
                            </span>
                        </div>
                        <div>
                            <p
                                style={{
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: '#e7e5e4',
                                    margin: '0 0 2px',
                                }}
                            >
                                2 of 5 tasks done
                            </p>
                            <p
                                style={{
                                    fontSize: 11,
                                    color: '#78716c',
                                    margin: 0,
                                }}
                            >
                                ~30 min remaining today
                            </p>
                        </div>
                    </div>

                    {/* Task List */}
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2,
                        }}
                    >
                        {tasks.map((task, i) => (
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
                                            : 'rgba(28, 25, 23, 0.4)',
                                    opacity:
                                        showTasks &&
                                        (task.done || i > completedAnim)
                                            ? 1
                                            : 0,
                                    transform:
                                        showTasks &&
                                        (task.done || i > completedAnim)
                                            ? 'translateY(0)'
                                            : 'translateY(8px)',
                                    transition: `opacity 0.3s ease ${i * 0.08}s, transform 0.3s ease ${i * 0.08}s`,
                                }}
                            >
                                <div
                                    style={{
                                        width: 20,
                                        height: 20,
                                        borderRadius: 6,
                                        flexShrink: 0,
                                        border: task.done
                                            ? 'none'
                                            : '1.5px solid #57534e',
                                        background: task.done
                                            ? '#7a9a7d'
                                            : 'transparent',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        animation:
                                            task.done && i === completedAnim
                                                ? 'checkBounce 0.4s ease'
                                                : 'none',
                                    }}
                                >
                                    {task.done && (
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
                                            color: task.done
                                                ? '#78716c'
                                                : '#e7e5e4',
                                            textDecoration: task.done
                                                ? 'line-through'
                                                : 'none',
                                        }}
                                    >
                                        {task.name}
                                    </p>
                                    <p
                                        style={{
                                            fontSize: 11,
                                            color: '#57534e',
                                            margin: '2px 0 0',
                                        }}
                                    >
                                        {task.room} · {task.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
