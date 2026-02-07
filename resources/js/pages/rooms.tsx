import KasanaAppLayout from '@/layouts/kasana-app-layout';
import { Head } from '@inertiajs/react';

export default function RoomsPage() {
    return (
        <>
            <Head title="Rooms" />
            <KasanaAppLayout title="Rooms" variant="horizontal">
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Rooms</h1>
                        <p className="mt-2 text-stone-400">
                            Manage your household rooms and spaces
                        </p>
                    </div>

                    {/* Placeholder content */}
                    <div className="rounded-lg border border-stone-800 bg-stone-900 p-12 text-center">
                        <div className="mx-auto max-w-md space-y-4">
                            <div className="text-6xl">🏠</div>
                            <h2 className="text-xl font-semibold text-white">
                                Coming Soon
                            </h2>
                            <p className="text-stone-400">
                                Room management features are under development.
                                Soon you'll be able to organize cleaning tasks
                                by room.
                            </p>
                        </div>
                    </div>
                </div>
            </KasanaAppLayout>
        </>
    );
}
