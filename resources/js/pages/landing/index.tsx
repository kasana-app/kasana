import { Input } from '@/components';
import { Button } from '@/components/ui/button';
import { Head } from '@inertiajs/react';
import { ArrowRight, Mail, SparklesIcon } from 'lucide-react';

export default function LandingPage() {
    return (
        <>
            <Head title="Welcome to Homey!" />
            <div className="flex h-screen flex-col items-center bg-linear-to-br">
                <header className="w-full">
                    <div className="mx-auto flex items-center justify-between px-4 py-6 md:max-w-7xl">
                        <div>Kasana</div>
                        <div className="flex items-center space-x-6">
                            <ul className="hidden items-center space-x-6 text-sm font-medium md:flex">
                                <li className="transition-all dark:text-terracotta-100/50 dark:hover:text-white">
                                    Features
                                </li>
                                <li className="transition-all dark:text-terracotta-100/50 dark:hover:text-white">
                                    How Ir Works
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

                <section className="w-full md:my-10">
                    <div className="mx-auto flex flex-col items-center justify-between space-y-10 px-4 py-6 md:max-w-7xl">
                        <div className="flex flex-col items-center">
                            <div className="mb-8 flex translate-y-0 items-center rounded-full border border-terracotta-400/15 bg-terracotta-800/25 px-5 py-1.5 text-xs font-semibold tracking-wider text-terracotta-400 opacity-100 transition-all duration-750 starting:translate-y-6 starting:opacity-0">
                                <span className="mr-3">
                                    <SparklesIcon size="16" />
                                </span>
                                <span>AI-powered home management</span>
                            </div>
                            <h1 className="max-w-3xl translate-y-0 text-center text-6xl leading-14 font-bold opacity-100 transition-all delay-150 duration-750 starting:translate-y-6 starting:opacity-0">
                                Your cleaning schedule,{' '}
                                <span className="bg-linear-to-r from-terracotta-400 to-orange-400 bg-clip-text text-transparent">
                                    created by AI
                                </span>{' '}
                                in 2 minutes
                            </h1>

                            <p className="mt-4 max-w-2xl translate-y-0 text-center text-lg opacity-100 transition-all delay-300 duration-750 dark:text-terracotta-100/60 starting:translate-y-6 starting:opacity-0">
                                Tell Kasana about your home, your family, and
                                your standards. Our AI builds a personalized
                                cleaning plan — with task assignments,
                                schedules, and streaks to keep you going.
                            </p>
                        </div>

                        <div className="flex w-full max-w-md translate-y-0 flex-col items-center space-y-6 opacity-100 transition-all delay-500 duration-750 starting:translate-y-6 starting:opacity-0">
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
                            <Button size="lg" className="text-md font-semibold">
                                <div className="flex items-center px-2">
                                    Join the Waitlist <ArrowRight />
                                </div>
                            </Button>
                            <span className="text-xs dark:text-terracotta-100/40">
                                Free to use. No ads. No data selling. Ever.
                            </span>
                        </div>
                    </div>
                </section>

                <section className="my-4 w-full md:my-10">
                    <div className="mx-auto flex w-full items-center justify-center space-y-10 px-4 py-6 md:max-w-7xl">
                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="flex w-60 flex-col justify-center space-y-2">
                                <span className="text-center text-4xl font-extrabold text-terracotta-500">
                                    2 min
                                </span>
                                <span className="text-center text-xs dark:text-terracotta-100/60">
                                    Setup time with AI
                                </span>
                            </div>

                            <div className="flex flex-col justify-center space-y-2">
                                <span className="text-center text-4xl font-extrabold text-terracotta-500">
                                    85%
                                </span>
                                <span className="text-center text-xs dark:text-terracotta-100/60">
                                    Task completion on AI-generated plans
                                </span>
                            </div>

                            <div className="flex flex-col justify-center space-y-2">
                                <span className="text-center text-4xl font-extrabold text-terracotta-500">
                                    14+
                                </span>
                                <span className="text-center text-xs dark:text-terracotta-100/60">
                                    Average streak plans
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
