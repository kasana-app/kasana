import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import { Head } from '@inertiajs/react';

export default function HouseholdCreate() {
    return (
        <>
            <Head title="Create Household" />
            <HouseholdCreationLayout
                title="Create a new household"
                description="Give your household a name and we'll help you get started"
                currentStep={1}
                totalSteps={3}
            >
                <div className="flex min-h-full flex-col">
                    {/* Form Content - scrollable if needed */}
                    <div className="flex-1">
                        <div className="rounded-lg border border-stone-800 bg-stone-900 p-6">
                            <div className="space-y-4">
                                <div>
                                    <label
                                        htmlFor="household-name"
                                        className="mb-2 block text-sm font-medium text-stone-100"
                                    >
                                        Household Name
                                    </label>
                                    <input
                                        type="text"
                                        id="household-name"
                                        placeholder="e.g., Our Family Home"
                                        className="w-full rounded-lg border border-stone-700 bg-stone-800 px-4 py-3 text-stone-100 placeholder-stone-500 transition-colors focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 focus:outline-none"
                                    />
                                    <p className="mt-2 text-xs text-stone-500">
                                        You can change this later in settings
                                    </p>
                                </div>

                                <div>
                                    <label
                                        htmlFor="household-type"
                                        className="mb-2 block text-sm font-medium text-stone-100"
                                    >
                                        Household Type
                                    </label>
                                    <select
                                        id="household-type"
                                        className="w-full rounded-lg border border-stone-700 bg-stone-800 px-4 py-3 text-stone-100 transition-colors focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 focus:outline-none"
                                    >
                                        <option value="">Select type...</option>
                                        <option value="single">
                                            Single Person
                                        </option>
                                        <option value="couple">Couple</option>
                                        <option value="family">Family</option>
                                        <option value="roommates">
                                            Roommates
                                        </option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation buttons at bottom */}
                    <div className="mt-6 flex items-center justify-between gap-4">
                        <button
                            type="button"
                            className="rounded-lg border border-stone-700 px-6 py-3 text-sm font-medium text-stone-300 transition-colors hover:bg-stone-800"
                        >
                            Skip for now
                        </button>
                        <button
                            type="button"
                            className="rounded-lg bg-terracotta-500 px-6 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-terracotta-400"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            </HouseholdCreationLayout>
        </>
    );
}
