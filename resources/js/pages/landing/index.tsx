import { Input } from '@/components';
import KasanaMobileAppMockup from '@/components/organisms/mobilie-app-mock';
import { Button } from '@/components/ui/button';
import earlyBird from '@/routes/early-bird';
import { Head, router } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    Flame,
    Home,
    Mail,
    Shield,
    Sparkles,
    Star,
    Users,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

// ─── Internal Components ────────────────────────────────────────────────

/**
 * Hook for animated counter with intersection observer
 */
function useCountUp(end: number, duration = 1800) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const started = useRef(false);

    useEffect(() => {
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
                        if (progress < 1) {
                            requestAnimationFrame(tick);
                        }
                    };
                    tick();
                }
            },
            { threshold: 0.3 },
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [end, duration]);

    return [count, ref] as const;
}

/**
 * Fade-in on scroll component
 */
function FadeIn({
    children,
    delay = 0,
    className = '',
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([e]) => {
                if (e.isIntersecting) {
                    setVisible(true);
                }
            },
            { threshold: 0.15 },
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${
                visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
            } ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

/**
 * Feature card component
 */
function FeatureCard({
    icon,
    title,
    description,
    iconColor = 'text-primary',
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    iconColor?: string;
}) {
    return (
        <div className="group flex flex-col rounded-xl border border-stone-800 bg-stone-900 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta-500/30">
            <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-lg border border-terracotta-700/20 bg-primary/10">
                <div className={iconColor}>{icon}</div>
            </div>
            <h3 className="mb-2 font-display text-lg font-semibold text-stone-100">
                {title}
            </h3>
            <p className="text-sm leading-relaxed text-stone-400">
                {description}
            </p>
        </div>
    );
}

/**
 * FAQ accordion item
 */
function FaqItem({ question, answer }: { question: string; answer: string }) {
    const [open, setOpen] = useState(false);

    return (
        <div
            className="cursor-pointer border-b border-stone-800 py-5 transition-colors hover:border-stone-700"
            onClick={() => setOpen(!open)}
        >
            <div className="flex items-center justify-between">
                <h3 className="pr-4 text-sm font-medium text-stone-200">
                    {question}
                </h3>
                <span
                    className={`shrink-0 text-xl text-stone-500 transition-transform duration-300 ${
                        open ? 'rotate-45' : 'rotate-0'
                    }`}
                >
                    +
                </span>
            </div>
            <div
                className={`overflow-hidden transition-all duration-400 ${
                    open ? 'mt-3 max-h-48' : 'max-h-0'
                }`}
            >
                <p className="text-sm leading-relaxed text-stone-400">
                    {answer}
                </p>
            </div>
        </div>
    );
}

/**
 * Pricing toggle component
 */
function PricingToggle({
    annual,
    setAnnual,
}: {
    annual: boolean;
    setAnnual: (value: boolean) => void;
}) {
    return (
        <div className="inline-flex items-center gap-3 rounded-full border border-stone-800 bg-stone-900 p-1">
            <button
                onClick={() => setAnnual(false)}
                className={`rounded-full px-5 py-2 text-xs font-medium transition-all ${
                    !annual
                        ? 'bg-stone-700 text-stone-100'
                        : 'bg-transparent text-stone-500'
                }`}
            >
                Monthly
            </button>
            <button
                onClick={() => setAnnual(true)}
                className={`rounded-full px-5 py-2 text-xs font-medium transition-all ${
                    annual
                        ? 'bg-stone-700 text-stone-100'
                        : 'bg-transparent text-stone-500'
                }`}
            >
                Yearly{' '}
                <span className="ml-1 text-xs text-sage-400">Save 17%</span>
            </button>
        </div>
    );
}

/**
 * Stat card component with animated counter
 */
function StatCard({
    end,
    suffix,
    label,
}: {
    end: number;
    suffix: string;
    label: string;
}) {
    const [count, ref] = useCountUp(end);

    return (
        <div ref={ref} className="flex flex-col items-center">
            <div className="mb-2 font-display text-5xl font-extrabold text-terracotta-500">
                {count}
                {suffix}
            </div>
            <p className="text-xs text-stone-500">{label}</p>
        </div>
    );
}

// ─── Main Component ─────────────────────────────────────────────────────

export default function LandingPage() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [annual, setAnnual] = useState(true);

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();

        if (email.includes('@')) {
            setSubmitted(true);
        }
        router.post(earlyBird.store.url(), { email });
    };

    return (
        <>
            <Head title="Welcome to Kasana!">
                <style>{`html { scroll-behavior: smooth; }`}</style>
            </Head>

            <div className="min-h-screen bg-stone-950 text-stone-100 antialiased">
                {/* ═══ NAVIGATION ═══ */}
                <nav className="sticky top-0 z-50 border-b border-stone-800/40 bg-stone-950/90 px-4 backdrop-blur-lg sm:px-6 lg:px-8">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
                        <a
                            href="#"
                            className="relative flex items-center gap-2 transition-opacity hover:opacity-80"
                        >
                            <span className="font-display text-2xl font-bold text-stone-100">
                                kasana
                            </span>
                            <span className="rounded bg-terracotta-500/10 px-2 py-0.5 text-[9px] font-semibold tracking-wider text-terracotta-500 uppercase">
                                Beta
                            </span>
                        </a>

                        {/* Desktop nav */}
                        <div className="hidden items-center gap-8 md:flex">
                            <a
                                href="#features"
                                className="text-sm font-medium text-stone-400 transition-colors hover:text-stone-200"
                            >
                                Features
                            </a>
                            <a
                                href="#how-it-works"
                                className="text-sm font-medium text-stone-400 transition-colors hover:text-stone-200"
                            >
                                How it works
                            </a>
                            <a
                                href="#pricing"
                                className="text-sm font-medium text-stone-400 transition-colors hover:text-stone-200"
                            >
                                Pricing
                            </a>
                            <a
                                href="#faq"
                                className="text-sm font-medium text-stone-400 transition-colors hover:text-stone-200"
                            >
                                FAQ
                            </a>
                            <Button size="md" asChild>
                                <a href="#waitlist">Join waitlist</a>
                            </Button>
                        </div>
                    </div>
                </nav>

                {/* ═══ HERO SECTION ═══ */}
                <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
                    {/* Hero glow effect */}
                    <div
                        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3"
                        style={{
                            width: '130%',
                            height: '100%',
                            background:
                                'radial-gradient(ellipse 60% 45% at 50% 0%, rgba(220,112,70,0.07) 0%, rgba(122,154,125,0.02) 50%, transparent 80%)',
                        }}
                    />

                    <div className="relative z-10 mx-auto max-w-7xl">
                        {/* Hero content grid */}
                        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                            {/* Text content */}
                            <div className="text-center lg:text-left">
                                <FadeIn delay={0}>
                                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-terracotta-500/20 bg-terracotta-500/10 px-4 py-1.5">
                                        <Sparkles className="h-4 w-4 text-terracotta-400" />
                                        <span className="text-xs font-medium text-terracotta-400">
                                            AI-powered setup in 2 minutes
                                        </span>
                                    </div>
                                </FadeIn>

                                <FadeIn delay={100}>
                                    <h1 className="mb-5 font-display text-5xl leading-tight font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                                        Your home,{' '}
                                        <span className="bg-gradient-to-r from-terracotta-400 to-orange-400 bg-clip-text text-transparent">
                                            finally organized
                                        </span>
                                    </h1>
                                </FadeIn>

                                <FadeIn delay={200}>
                                    <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-stone-400 lg:mx-0">
                                        A cleaner home. Chores split fairly.
                                        Kids learning responsibility. Kasana
                                        makes it happen — no spreadsheets, no
                                        arguments, no guesswork.
                                    </p>
                                </FadeIn>

                                {/* Waitlist form */}
                                <FadeIn delay={300}>
                                    <div
                                        id="waitlist"
                                        className="mx-auto lg:mx-0 lg:max-w-md"
                                    >
                                        {!submitted ? (
                                            <form
                                                onSubmit={handleSubmit}
                                                className="flex flex-col gap-3 sm:flex-row"
                                            >
                                                <Input
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) =>
                                                        setEmail(e.target.value)
                                                    }
                                                    placeholder="you@email.com"
                                                    icon={Mail}
                                                    className="flex-1"
                                                    required
                                                />
                                                <Button
                                                    type="submit"
                                                    size="lg"
                                                    className="whitespace-nowrap"
                                                >
                                                    Join waitlist
                                                    <ArrowRight className="ml-1 h-4 w-4" />
                                                </Button>
                                            </form>
                                        ) : (
                                            <div className="flex items-center gap-3 rounded-xl border border-sage-400/30 bg-sage-400/10 px-6 py-4">
                                                <Check className="h-5 w-5 shrink-0 text-sage-400" />
                                                <span className="text-sm font-medium text-sage-300">
                                                    You're on the list! We'll
                                                    reach out when Kasana is
                                                    ready.
                                                </span>
                                            </div>
                                        )}
                                        <p className="mt-3 text-xs text-stone-600">
                                            Free to use. No spam. Unsubscribe
                                            anytime.
                                        </p>
                                    </div>
                                </FadeIn>
                            </div>

                            {/* Mobile mockup */}
                            <FadeIn delay={400} className="flex justify-center">
                                <KasanaMobileAppMockup />
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* ═══ BENEFIT PILLARS ═══ */}
                <section className="px-4 py-24 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <FadeIn>
                            <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
                                <div className="p-6">
                                    <span className="mb-3 block text-4xl">
                                        🏠
                                    </span>
                                    <h3 className="mb-2 font-display text-xl font-semibold text-stone-100">
                                        An organized home
                                    </h3>
                                    <p className="text-sm leading-relaxed text-stone-400">
                                        Every room covered, every task
                                        scheduled. Nothing falls through the
                                        cracks.
                                    </p>
                                </div>

                                <div className="p-6">
                                    <span className="mb-3 block text-4xl">
                                        ⚖️
                                    </span>
                                    <h3 className="mb-2 font-display text-xl font-semibold text-stone-100">
                                        Chores split fairly
                                    </h3>
                                    <p className="text-sm leading-relaxed text-stone-400">
                                        Balanced task distribution so no one
                                        carries more than their share.
                                    </p>
                                </div>

                                <div className="p-6">
                                    <span className="mb-3 block text-4xl">
                                        ⭐
                                    </span>
                                    <h3 className="mb-2 font-display text-xl font-semibold text-stone-100">
                                        Kids who help out
                                    </h3>
                                    <p className="text-sm leading-relaxed text-stone-400">
                                        Age-appropriate tasks help children
                                        build habits and take ownership.
                                    </p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* ═══ STATS SECTION ═══ */}
                <section className="px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
                            <StatCard
                                end={2}
                                suffix=" min"
                                label="Setup time with AI"
                            />
                            <StatCard
                                end={85}
                                suffix="%"
                                label="Task completion on AI-generated plans"
                            />
                            <StatCard
                                end={14}
                                suffix="+"
                                label="Average streak days"
                            />
                        </div>
                    </div>
                </section>

                {/* ═══ FEATURES ═══ */}
                <section id="features" className="px-4 py-24 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <FadeIn>
                            <div className="mb-14 text-center">
                                <p className="mb-3 text-xs font-semibold tracking-widest text-sage-400 uppercase">
                                    How Kasana helps
                                </p>
                                <h2 className="mb-4 font-display text-4xl font-bold text-stone-100 sm:text-5xl">
                                    Everything your household needs
                                </h2>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            <FadeIn delay={100}>
                                <FeatureCard
                                    icon={<Home size={28} />}
                                    title="Personalized cleaning plans"
                                    description="Tell Kasana about your home and it builds a complete schedule — tasks, frequencies, and assignments tailored to how you actually live."
                                    iconColor="text-terracotta-500"
                                />
                            </FadeIn>

                            <FadeIn delay={150}>
                                <FeatureCard
                                    icon={<Users size={28} />}
                                    title="Fair task distribution"
                                    description="Tasks rotate between household members automatically. No more 'I always do the dishes' arguments."
                                    iconColor="text-sage-400"
                                />
                            </FadeIn>

                            <FadeIn delay={200}>
                                <FeatureCard
                                    icon={<Star size={28} />}
                                    title="Kid Mode"
                                    description="Safe, age-appropriate tasks in a playful interface. Kids earn stars and build streaks. Parents stay in control."
                                    iconColor="text-amber-500"
                                />
                            </FadeIn>

                            <FadeIn delay={250}>
                                <FeatureCard
                                    icon={<Flame size={28} />}
                                    title="Streaks & habits"
                                    description="Daily streaks and achievements turn cleaning into a habit. The longer you go, the harder it is to break the chain."
                                    iconColor="text-amber-500"
                                />
                            </FadeIn>

                            <FadeIn delay={300}>
                                <FeatureCard
                                    icon={<Sparkles size={28} />}
                                    title="Smart scheduling"
                                    description="Tasks spread evenly through the week so nothing piles up. Missed something? Kasana adjusts automatically."
                                    iconColor="text-purple-500"
                                />
                            </FadeIn>

                            <FadeIn delay={350}>
                                <FeatureCard
                                    icon={<Shield size={28} />}
                                    title="Privacy by design"
                                    description="No ads, no data selling. Children never need accounts. Your home data stays yours."
                                    iconColor="text-sage-400"
                                />
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* ═══ HOW IT WORKS ═══ */}
                <section
                    id="how-it-works"
                    className="px-4 py-24 sm:px-6 lg:px-8"
                >
                    <div className="mx-auto max-w-7xl">
                        <FadeIn>
                            <div className="mb-16 text-center">
                                <p className="mb-3 text-xs font-semibold tracking-widest text-terracotta-400 uppercase">
                                    How it works
                                </p>
                                <h2 className="font-display text-4xl font-bold text-stone-100 sm:text-5xl">
                                    Set up in minutes, not hours
                                </h2>
                            </div>
                        </FadeIn>

                        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                            <FadeIn delay={100}>
                                <div className="relative rounded-2xl border border-stone-800 bg-stone-900 p-8">
                                    {/* Large background step number */}
                                    <span className="absolute top-4 right-5 font-mono text-5xl font-bold text-terracotta-500/[0.07]">
                                        01
                                    </span>

                                    {/* Small step badge */}
                                    <span className="mb-3 block font-mono text-xs font-semibold text-terracotta-500">
                                        01
                                    </span>

                                    <h3 className="mb-2.5 font-display text-xl font-semibold text-stone-100">
                                        Describe your home
                                    </h3>
                                    <p className="text-sm leading-relaxed text-stone-400">
                                        Add your rooms, household members, and
                                        preferences. It takes about 90 seconds.
                                    </p>
                                </div>
                            </FadeIn>

                            <FadeIn delay={200}>
                                <div className="relative rounded-2xl border border-stone-800 bg-stone-900 p-8">
                                    {/* Large background step number */}
                                    <span className="absolute top-4 right-5 font-mono text-5xl font-bold text-terracotta-500/[0.07]">
                                        02
                                    </span>

                                    {/* Small step badge */}
                                    <span className="mb-3 block font-mono text-xs font-semibold text-terracotta-500">
                                        02
                                    </span>

                                    <h3 className="mb-2.5 font-display text-xl font-semibold text-stone-100">
                                        Get your plan
                                    </h3>
                                    <p className="text-sm leading-relaxed text-stone-400">
                                        Kasana generates a complete cleaning
                                        schedule — every task, frequency, and
                                        assignment personalized to your
                                        household.
                                    </p>
                                </div>
                            </FadeIn>

                            <FadeIn delay={300}>
                                <div className="relative rounded-2xl border border-stone-800 bg-stone-900 p-8">
                                    {/* Large background step number */}
                                    <span className="absolute top-4 right-5 font-mono text-5xl font-bold text-terracotta-500/[0.07]">
                                        03
                                    </span>

                                    {/* Small step badge */}
                                    <span className="mb-3 block font-mono text-xs font-semibold text-terracotta-500">
                                        03
                                    </span>

                                    <h3 className="mb-2.5 font-display text-xl font-semibold text-stone-100">
                                        Start cleaning
                                    </h3>
                                    <p className="text-sm leading-relaxed text-stone-400">
                                        Check off tasks, build streaks, and
                                        watch your home stay organized week
                                        after week.
                                    </p>
                                </div>
                            </FadeIn>
                        </div>
                    </div>
                </section>

                {/* ═══ THE MAGIC BEHIND IT ═══ */}
                <section className="px-4 py-24 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                            {/* Text content */}
                            <FadeIn>
                                <div>
                                    <p className="mb-3 text-xs font-semibold tracking-widest text-sage-400 uppercase">
                                        The magic behind it
                                    </p>
                                    <h2 className="mb-4 font-display text-4xl leading-tight font-bold text-stone-100 sm:text-5xl">
                                        Your plan, built by AI
                                        <br />
                                        <span className="font-medium text-stone-400">
                                            in about 2 minutes
                                        </span>
                                    </h2>
                                    <p className="mb-6 text-base leading-relaxed text-stone-400">
                                        No templates, no guesswork. Kasana's AI
                                        analyzes your home, your family, and
                                        your standards — then builds a schedule
                                        that actually fits your life.
                                    </p>
                                    <div className="flex flex-col gap-3.5">
                                        {[
                                            'Personalized to your rooms, family size, and preferences',
                                            'Age-appropriate tasks assigned automatically for kids',
                                            'Fair rotation so everyone contributes equally',
                                            'Fully editable — adjust anything after generation',
                                        ].map((item, i) => (
                                            <div
                                                key={i}
                                                className="flex items-start gap-2.5"
                                            >
                                                <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-terracotta-500" />
                                                <span className="text-sm leading-relaxed text-stone-300">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </FadeIn>

                            {/* Terminal mockup */}
                            <FadeIn delay={200}>
                                <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6 font-mono text-xs text-stone-500">
                                    {/* Terminal header with dots */}
                                    <div className="mb-4 flex items-center gap-2">
                                        <div className="h-2.5 w-2.5 rounded-full bg-[#dc4a4a]" />
                                        <div className="h-2.5 w-2.5 rounded-full bg-[#e9a23b]" />
                                        <div className="h-2.5 w-2.5 rounded-full bg-[#5a7d5d]" />
                                        <span className="ml-2 text-[11px] text-stone-600">
                                            kasana — plan generator
                                        </span>
                                    </div>

                                    {/* Terminal content */}
                                    <div className="leading-[2.2]">
                                        <span className="text-stone-600">
                                            →
                                        </span>{' '}
                                        <span className="text-sage-400">
                                            Analyzing
                                        </span>{' '}
                                        3BR apartment, family of 4...
                                        <br />
                                        <span className="text-stone-600">
                                            →
                                        </span>{' '}
                                        <span className="text-sage-400">
                                            Generating
                                        </span>{' '}
                                        tasks for 7 rooms...
                                        <br />
                                        <span className="text-stone-600">
                                            →
                                        </span>{' '}
                                        <span className="text-sage-400">
                                            Assigning
                                        </span>{' '}
                                        age-appropriate tasks...
                                        <br />
                                        <br />
                                        <span className="text-terracotta-500">
                                            ✓
                                        </span>{' '}
                                        <span className="text-terracotta-400">
                                            Kitchen
                                        </span>{' '}
                                        — 8 tasks
                                        <br />
                                        <span className="text-terracotta-500">
                                            ✓
                                        </span>{' '}
                                        <span className="text-terracotta-400">
                                            Bathrooms (×2)
                                        </span>{' '}
                                        — 12 tasks
                                        <br />
                                        <span className="text-terracotta-500">
                                            ✓
                                        </span>{' '}
                                        <span className="text-terracotta-400">
                                            Bedrooms (×3)
                                        </span>{' '}
                                        — 9 tasks
                                        <br />
                                        <span className="text-terracotta-500">
                                            ✓
                                        </span>{' '}
                                        <span className="text-terracotta-400">
                                            Living Room
                                        </span>{' '}
                                        — 5 tasks
                                        <br />
                                        <br />
                                        <span className="text-stone-600">
                                            ━━━━━━━━━━━━━━━━━━━━━━━━━━━
                                        </span>
                                        <br />
                                        <span className="text-sage-300">
                                            ✨ Plan ready!
                                        </span>{' '}
                                        <span className="text-stone-400">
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
                    className="bg-gradient-to-b from-stone-950 via-[#0f0d0c] to-stone-950 px-4 py-24 sm:px-6 lg:px-8"
                >
                    <div className="mx-auto max-w-7xl">
                        <FadeIn>
                            <div className="mb-12 text-center">
                                <p className="mb-3 text-xs font-semibold tracking-widest text-terracotta-400 uppercase">
                                    Pricing
                                </p>
                                <h2 className="mb-4 font-display text-4xl font-bold text-stone-100 sm:text-5xl">
                                    Start free, upgrade when you're ready
                                </h2>
                                <p className="mx-auto mb-7 max-w-md text-base text-stone-400">
                                    No hidden fees. No ads. No data selling.
                                    Ever.
                                </p>
                                <div className="flex justify-center">
                                    <PricingToggle
                                        annual={annual}
                                        setAnnual={setAnnual}
                                    />
                                </div>
                            </div>
                        </FadeIn>

                        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5 md:grid-cols-2">
                            {/* Free tier */}
                            <FadeIn delay={100}>
                                <div className="rounded-2xl border border-stone-800 bg-stone-900 p-8">
                                    <h3 className="mb-1 font-display text-2xl font-semibold text-stone-100">
                                        Free
                                    </h3>
                                    <p className="mb-5 text-xs text-stone-500">
                                        For one household
                                    </p>
                                    <div className="mb-6">
                                        <span className="font-display text-5xl font-extrabold text-stone-100">
                                            $0
                                        </span>
                                        <span className="text-sm text-stone-500">
                                            /forever
                                        </span>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="mb-7 w-full"
                                    >
                                        Get started
                                    </Button>
                                    <div className="flex flex-col gap-3">
                                        {[
                                            '1 household, unlimited members',
                                            'AI-generated cleaning plan',
                                            'Streaks & achievements',
                                            'Kid Mode',
                                            '1 plan regeneration / month',
                                        ].map((feature, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-2.5"
                                            >
                                                <Check className="h-[18px] w-[18px] shrink-0 text-stone-400" />
                                                <span className="text-xs text-stone-300">
                                                    {feature}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </FadeIn>

                            {/* Plus tier */}
                            <FadeIn delay={200}>
                                <div className="relative rounded-2xl border border-terracotta-500/25 bg-stone-900 p-8">
                                    <div className="absolute -top-3 left-6 rounded-full bg-terracotta-500 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
                                        Popular
                                    </div>
                                    <h3 className="mb-1 font-display text-2xl font-semibold text-stone-100">
                                        Plus
                                    </h3>
                                    <p className="mb-5 text-xs text-stone-500">
                                        For power users
                                    </p>
                                    <div className="mb-6">
                                        <span className="font-display text-5xl font-extrabold text-terracotta-400">
                                            ${annual ? '4.17' : '5'}
                                        </span>
                                        <span className="text-sm text-stone-500">
                                            /month
                                        </span>
                                        {annual && (
                                            <span className="mt-1 block text-xs text-stone-500">
                                                $50/year billed annually
                                            </span>
                                        )}
                                    </div>
                                    <Button size="lg" className="mb-7 w-full">
                                        Upgrade to Plus
                                    </Button>
                                    <div className="flex flex-col gap-3">
                                        {[
                                            'Everything in Free',
                                            'Multiple households',
                                            'Unlimited plan regenerations',
                                            'Smart AI suggestions',
                                            'Priority support',
                                        ].map((feature, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-2.5"
                                            >
                                                <Check className="h-[18px] w-[18px] shrink-0 text-terracotta-400" />
                                                <span className="text-xs text-stone-300">
                                                    {feature}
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
                <section id="faq" className="px-4 py-24 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <FadeIn>
                            <div className="mb-12 text-center">
                                <p className="mb-3 text-xs font-semibold tracking-widest text-sage-400 uppercase">
                                    FAQ
                                </p>
                                <h2 className="font-display text-4xl font-bold text-stone-100 sm:text-5xl">
                                    Frequently asked questions
                                </h2>
                            </div>
                        </FadeIn>

                        <FadeIn delay={100}>
                            <div className="space-y-1">
                                <FaqItem
                                    question="How does the AI generate my cleaning plan?"
                                    answer="During onboarding, we ask about your home size, rooms, household members, and cleaning preferences. Our AI uses this information to create a personalized schedule with task frequencies, assignments, and time estimates tailored to your lifestyle."
                                />
                                <FaqItem
                                    question="Is Kasana really free?"
                                    answer="Yes! The core Kasana app is completely free with no ads or hidden fees. You can create a household, generate an AI plan, assign tasks, and track streaks without paying anything. Plus is optional for advanced features."
                                />
                                <FaqItem
                                    question="Can kids use Kasana?"
                                    answer="Absolutely! Kasana has a special Kid Mode with age-appropriate tasks, a simplified interface, and fun celebrations. Children don't need their own accounts — parents manage everything and can assign tasks directly."
                                />
                                <FaqItem
                                    question="What if I don't like the AI-generated plan?"
                                    answer="You have full control! You can edit any task, change frequencies, reassign members, or add your own tasks. The AI creates a starting point, but the plan is yours to customize."
                                />
                                <FaqItem
                                    question="How do streaks work?"
                                    answer="Every day you complete your assigned tasks, your streak grows. Streaks motivate consistency and help build cleaning habits. If you miss a day, your streak resets, but you can always start fresh."
                                />
                                <FaqItem
                                    question="Is my data private and secure?"
                                    answer="Yes. We take privacy seriously. Your household data is encrypted, never sold to third parties, and only used to provide you with the Kasana service. You can delete your account and data at any time."
                                />
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* ═══ FINAL CTA ═══ */}
                <section className="px-4 py-24 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-4xl text-center">
                        <FadeIn>
                            <div className="rounded-2xl border border-stone-800 bg-gradient-to-br from-stone-900 to-stone-950 p-12">
                                <h2 className="mb-4 font-display text-4xl font-bold text-stone-100 sm:text-5xl">
                                    Ready to organize your home?
                                </h2>
                                <p className="mb-8 text-lg text-stone-400">
                                    Join the waitlist and be the first to know
                                    when Kasana launches.
                                </p>

                                {!submitted ? (
                                    <form
                                        onSubmit={handleSubmit}
                                        className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
                                    >
                                        <Input
                                            type="email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            placeholder="you@email.com"
                                            icon={Mail}
                                            className="flex-1"
                                            required
                                        />
                                        <Button
                                            type="submit"
                                            size="lg"
                                            className="whitespace-nowrap"
                                        >
                                            Join waitlist
                                            <ArrowRight className="ml-1 h-4 w-4" />
                                        </Button>
                                    </form>
                                ) : (
                                    <div className="mx-auto flex max-w-md items-center gap-3 rounded-xl border border-sage-400/30 bg-sage-400/10 px-6 py-4">
                                        <Check className="h-5 w-5 shrink-0 text-sage-400" />
                                        <span className="text-sm font-medium text-sage-300">
                                            You're on the list! We'll reach out
                                            when Kasana is ready.
                                        </span>
                                    </div>
                                )}
                            </div>
                        </FadeIn>
                    </div>
                </section>

                {/* ═══ FOOTER ═══ */}
                <footer className="border-t border-stone-800 px-4 py-12 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                            <a
                                href="#"
                                className="flex items-center gap-2 transition-opacity hover:opacity-80"
                            >
                                <span className="font-display text-xl font-bold text-stone-100">
                                    kasana
                                </span>
                                <span className="text-xs text-stone-500">
                                    © 2026
                                </span>
                            </a>
                            <div className="flex gap-6 text-sm text-stone-500">
                                <a
                                    href="#"
                                    className="transition-colors hover:text-stone-300"
                                >
                                    Privacy
                                </a>
                                <a
                                    href="#"
                                    className="transition-colors hover:text-stone-300"
                                >
                                    Terms
                                </a>
                                <a
                                    href="#"
                                    className="transition-colors hover:text-stone-300"
                                >
                                    Contact
                                </a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
