import KasanaAppLayout from '@/layouts/kasana-app-layout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <KasanaAppLayout title="Dashboard" variant="horizontal">
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Dashboard
                        </h1>
                        <p className="mt-2 text-stone-400">
                            Welcome back! Here's your household overview
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid gap-4 md:grid-cols-3">
                        <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                            <div className="text-sm font-medium text-stone-400">
                                Tasks Completed
                            </div>
                            <div className="mt-2 text-3xl font-bold text-white">
                                0
                            </div>
                        </div>
                        <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                            <div className="text-sm font-medium text-stone-400">
                                Active Rooms
                            </div>
                            <div className="mt-2 text-3xl font-bold text-white">
                                0
                            </div>
                        </div>
                        <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                            <div className="text-sm font-medium text-stone-400">
                                Achievements
                            </div>
                            <div className="mt-2 text-3xl font-bold text-white">
                                0
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="rounded-lg border border-stone-800 bg-stone-900 p-12 text-center">
                        <div className="mx-auto max-w-md space-y-4">
                            <div className="text-6xl">🏡</div>
                            <h2 className="text-xl font-semibold text-white">
                                Welcome to Kasana
                            </h2>
                            <p className="text-stone-400">
                                Your household management system is ready. Get
                                started by creating tasks and organizing your
                                rooms.
                            </p>
                        </div>
                    </div>
                </div>
            </KasanaAppLayout>
        </>
    );
}
