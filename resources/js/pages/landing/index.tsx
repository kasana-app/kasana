import { Heading, Input } from '@/components';
import KasanaMobileAppMockup from '@/components/organisms/mobilie-app-mock';
import { Button } from '@/components/ui/button';
import { Head } from '@inertiajs/react';
import {
    ArrowRight,
    Flame,
    Heart,
    Mail,
    Shield,
    SparklesIcon,
    Star,
    Users,
} from 'lucide-react';

export default function LandingPage() {
    return (
        <>
            <Head title="Welcome to Kasana!" />
            <div className="flex min-h-9/12 flex-col items-center justify-center bg-linear-to-br">
                <header className="w-full">
                    <div className="mx-auto flex items-center justify-between px-4 py-6 md:max-w-6xl">
                        <div className="relative flex items-center">
                            <div className="mr-2 hidden h-9 w-9 items-center justify-center rounded-lg bg-primary font-display font-extrabold">
                                K
                            </div>
                            <span className="font-display text-2xl font-extrabold">
                                kasana
                            </span>
                            <span className="absolute -right-10 text-tiny font-semibold tracking-wider text-primary uppercase">
                                Beta
                            </span>
                        </div>
                        <div className="flex items-center space-x-6">
                            <ul className="hidden items-center space-x-6 text-sm font-medium md:flex">
                                <li className="transition-all dark:text-terracotta-100/50 dark:hover:text-white">
                                    Features
                                </li>
                                <li className="transition-all dark:text-terracotta-100/50 dark:hover:text-white">
                                    How It Works
                                </li>
                                <li className="transition-all dark:text-terracotta-100/50 dark:hover:text-white">
                                    Pricing
                                </li>
                                <li className="transition-all dark:text-terracotta-100/50 dark:hover:text-white">
                                    FAQ
                                </li>
                            </ul>
                            <Button size="md">Join Waitlist</Button>
                        </div>
                    </div>
                </header>

                <section className="flex w-full flex-1 items-center md:mt-10">
                    <div className="mx-auto grid grid-cols-1 items-center justify-center gap-12 space-y-10 px-4 py-6 md:max-w-6xl lg:grid-cols-2">
                        <div className="flex flex-col">
                            <div className="mb-10">
                                <div className="inline-flex translate-y-0 items-center rounded-full border border-terracotta-400/15 bg-terracotta-800/25 px-5 py-1.5 text-xs font-semibold tracking-wider text-terracotta-400 opacity-100 transition-all duration-750 starting:translate-y-6 starting:opacity-0">
                                    <span className="mr-3">
                                        <SparklesIcon size="16" />
                                    </span>
                                    <span>AI-powered setup in 2 minutes</span>
                                </div>
                            </div>
                            <h1 className="max-w-3xl translate-y-0 font-display text-6xl leading-14 font-bold opacity-100 transition-all delay-150 duration-750 starting:translate-y-6 starting:opacity-0">
                                Your home,{' '}
                                <span className="bg-linear-to-r from-terracotta-400 to-orange-400 bg-clip-text text-transparent">
                                    finally organized
                                </span>{' '}
                            </h1>

                            <p className="mt-4 max-w-2xl translate-y-0 text-lg text-muted-foreground opacity-100 transition-all delay-300 duration-750 starting:translate-y-6 starting:opacity-0">
                                A cleaner home. Chores split fairly. Kids
                                learning responsibility. Kasana makes it happen
                                — no spreadsheets, no arguments, no guesswork.
                            </p>

                            <div className="mt-20 flex w-full max-w-md translate-y-0 flex-col space-y-6 opacity-100 transition-all delay-500 duration-750 starting:translate-y-6 starting:opacity-0">
                                <Input
                                    className="w-full"
                                    icon={Mail}
                                    type="text"
                                    name="name"
                                    placeholder="your@email.com"
                                    required
                                    tabIndex={1}
                                    autoComplete="name"
                                />
                                <Button
                                    size="lg"
                                    className="text-md font-semibold"
                                >
                                    <div className="flex items-center px-2">
                                        Join the Waitlist <ArrowRight />
                                    </div>
                                </Button>
                                <span className="text-xs text-muted-foreground">
                                    Free to use. No spam. Unsubscribe anytime.
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center justify-center">
                            <KasanaMobileAppMockup />
                        </div>
                    </div>
                </section>
            </div>
            <div className="flex h-screen flex-col items-center bg-linear-to-br">
                <section className="my-4 w-full md:my-10">
                    <div className="mx-auto flex w-full items-center justify-center space-y-10 px-4 py-6 md:max-w-6xl">
                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="flex w-60 flex-col justify-center space-y-2">
                                <Heading
                                    level={1}
                                    className="text-center font-extrabold text-primary"
                                >
                                    2 min
                                </Heading>
                                <span className="text-center text-xs dark:text-terracotta-100/60">
                                    Setup time with AI
                                </span>
                            </div>

                            <div className="flex flex-col justify-center space-y-2">
                                <Heading
                                    level={1}
                                    className="text-center font-extrabold text-primary"
                                >
                                    85%
                                </Heading>
                                <span className="text-center text-xs text-muted-foreground">
                                    Task completion on AI-generated plans
                                </span>
                            </div>

                            <div className="flex flex-col justify-center space-y-2">
                                <Heading
                                    level={1}
                                    className="text-center font-extrabold text-primary"
                                >
                                    14+
                                </Heading>
                                <span className="text-center text-xs text-muted-foreground">
                                    Average streak plans
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="my-4 w-full md:my-10">
                    <div className="mx-auto flex w-full flex-col items-center justify-center space-y-10 px-4 py-6 md:max-w-6xl">
                        <header className="flex w-full flex-col items-center space-y-2">
                            <h4 className="text-md text-center tracking-wider text-primary uppercase">
                                Features
                            </h4>
                            <Heading level={3} className="text-center">
                                Everything your home needs
                            </Heading>
                            <p className="text-center text-muted-foreground">
                                Kasana handles the planning so you can focus on
                                the doing.
                            </p>
                        </header>
                        <div className="mx-auto grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
                            <div className="flex flex-col rounded-lg border border-terracotta-700/20 bg-card p-6">
                                <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-lg border border-terracotta-700/20 bg-primary/10 text-primary">
                                    <SparklesIcon size="26" />
                                </div>
                                <h2 className="mb-2 text-lg font-semibold">
                                    AI-Generated Plans
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Answer a few questions about your home and
                                    family. Our AI creates a complete cleaning
                                    schedule tailored to your life — rooms,
                                    frequencies, assignments, everything.
                                </p>
                            </div>
                            <div className="flex flex-col rounded-lg border border-terracotta-700/20 bg-card p-6">
                                <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-lg border border-terracotta-700/20 bg-primary/10 text-primary">
                                    <Flame
                                        size={26}
                                        className="text-orange-300"
                                    />
                                </div>
                                <h2 className="mb-2 text-lg font-semibold">
                                    Streaks & Achievements
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Build momentum with daily streaks. Unlock
                                    achievements as you hit milestones. Cleaning
                                    becomes a habit, not a chore.
                                </p>
                            </div>
                            <div className="flex flex-col rounded-lg border border-terracotta-700/20 bg-card p-6">
                                <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-lg border border-terracotta-700/20 bg-primary/10 text-primary">
                                    <Users
                                        size={26}
                                        className="text-teal-300"
                                    />
                                </div>
                                <h2 className="mb-2 text-lg font-semibold">
                                    Family Task Sharing
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Assign tasks to every household member. Set
                                    up fair rotations. Everyone knows what they
                                    need to do — and when.
                                </p>
                            </div>
                            <div className="flex flex-col rounded-lg border border-terracotta-700/20 bg-card p-6">
                                <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-lg border border-terracotta-700/20 bg-primary/10 text-primary">
                                    <Shield
                                        size={26}
                                        className="text-sage-500"
                                    />
                                </div>
                                <h2 className="mb-2 text-lg font-semibold">
                                    Kid Mode & Parental Controls
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Age-appropriate tasks only. Big, friendly
                                    interface with celebrations and stars.
                                    Parents control everything. No account
                                    needed for children.
                                </p>
                            </div>
                            <div className="flex flex-col rounded-lg border border-terracotta-700/20 bg-card p-6">
                                <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-lg border border-terracotta-700/20 bg-primary/10 text-primary">
                                    <Star
                                        size={26}
                                        className="text-purple-500"
                                    />
                                </div>
                                <h2 className="mb-2 text-lg font-semibold">
                                    Smart Suggestions
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Kasana learns from your habits. Missed a
                                    task? It suggests rescheduling. Seasonal
                                    deep clean? It reminds you. Your plan gets
                                    smarter over time.
                                </p>
                            </div>
                            <div className="flex flex-col rounded-lg border border-terracotta-700/20 bg-card p-6">
                                <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-lg border border-terracotta-700/20 bg-primary/10 text-primary">
                                    <Heart size={26} />
                                </div>
                                <h2 className="mb-2 text-lg font-semibold">
                                    Free to Use
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Kasana is free. No ads, no data selling, no
                                    hidden fees. Upgrade to Plus only if you
                                    want more AI features and multiple
                                    households.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="my-4 w-full md:my-10">
                    <div className="mx-auto flex w-full flex-col items-center justify-center space-y-10 px-4 py-6 md:max-w-6xl">
                        <header className="flex w-full flex-col items-center space-y-2">
                            <h4 className="text-md text-center tracking-wider text-sage-500 uppercase">
                                How it works
                            </h4>
                            <Heading level={3} className="text-center">
                                Three steps to a cleaner home
                            </Heading>
                        </header>
                        <div className="mx-auto flex w-full flex-wrap justify-center gap-6 lg:flex-nowrap lg:gap-28">
                            <div className="flex max-w-lg flex-col space-y-6 md:w-1/3">
                                <div className="flex flex-col -space-y-3">
                                    <Heading
                                        level={1}
                                        className="text-center font-extrabold text-muted-foreground opacity-30"
                                    >
                                        01
                                    </Heading>
                                    <Heading level={5} className="text-center">
                                        Tell us about your home
                                    </Heading>
                                </div>
                                <div className="text-center text-sm text-muted-foreground">
                                    Select your rooms, add household members,
                                    and set your cleaning preferences. Takes
                                    about 90 seconds.
                                </div>
                            </div>

                            <div className="flex max-w-lg flex-col space-y-6 md:w-1/3">
                                <div className="flex flex-col -space-y-3">
                                    <Heading
                                        level={1}
                                        className="text-center font-extrabold text-muted-foreground opacity-30"
                                    >
                                        02
                                    </Heading>
                                    <Heading level={5} className="text-center">
                                        AI builds your plan
                                    </Heading>
                                </div>
                                <div className="text-center text-sm text-muted-foreground">
                                    Our AI generates a complete schedule —
                                    tasks, frequencies, assignments, and time
                                    estimates. All personalized to your
                                    household.
                                </div>
                            </div>

                            <div className="flex max-w-lg flex-col space-y-6 md:w-1/3">
                                <div className="flex flex-col -space-y-3">
                                    <Heading
                                        level={1}
                                        className="text-center font-extrabold text-muted-foreground opacity-30"
                                    >
                                        03
                                    </Heading>
                                    <Heading level={5} className="text-center">
                                        Start cleaning (with streaks)
                                    </Heading>
                                </div>
                                <div className="text-center text-sm text-muted-foreground">
                                    Complete tasks, build streaks, earn
                                    achievements. Adjust anything you want. Your
                                    plan evolves with you.
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
