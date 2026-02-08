import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import KasanaAppLayout from '@/layouts/kasana-app-layout';
import householdsRoutes from '@/routes/households';
import onboardingHouseholdType from '@/routes/onboarding/household-type';
import type { Household } from '@/types';
import { Head, router } from '@inertiajs/react';
import { Users } from 'lucide-react';

export interface HouseholdSelectProps {
    households: Household[];
}

export default function HouseholdSelect({ households }: HouseholdSelectProps) {
    const handleSelectHousehold = (householdId: string) => {
        router.patch(
            householdsRoutes.switch.url(),
            { household_id: householdId },
            {
                preserveState: false,
                preserveScroll: false,
            },
        );
    };

    const handleCreateHousehold = () => {
        router.visit(onboardingHouseholdType.create.url());
    };

    return (
        <>
            <Head title="Select Household" />
            <KasanaAppLayout title="Select Household" variant="horizontal">
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Select a Household
                        </h1>
                        <p className="mt-2 text-stone-400">
                            Choose which household you'd like to manage
                        </p>
                    </div>

                    {households.length === 0 ? (
                        <div className="rounded-lg border border-stone-800 bg-stone-900 p-12 text-center">
                            <div className="mx-auto max-w-md space-y-4">
                                <div className="text-6xl">🏠</div>
                                <h2 className="text-xl font-semibold text-white">
                                    No Households Yet
                                </h2>
                                <p className="text-stone-400">
                                    You don't belong to any households. Create
                                    one to get started with Kasana.
                                </p>
                                <Button
                                    onClick={handleCreateHousehold}
                                    className="mt-4"
                                >
                                    Create Your First Household
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {households.map((household) => (
                                <div
                                    key={household.id}
                                    className="flex items-center justify-between rounded-lg border border-stone-800 bg-stone-900 p-6 transition-colors hover:border-stone-700"
                                >
                                    <div className="flex-1 space-y-2">
                                        <div className="flex items-center gap-3">
                                            <h3 className="text-lg font-semibold text-white">
                                                {household.name}
                                            </h3>
                                            <Badge variant="secondary">
                                                {household.role_label}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-stone-400">
                                            <span className="capitalize">
                                                {household.type}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Users className="size-4" />
                                                {household.memberCount}{' '}
                                                {household.memberCount === 1
                                                    ? 'member'
                                                    : 'members'}
                                            </span>
                                        </div>
                                    </div>
                                    <Button
                                        onClick={() =>
                                            handleSelectHousehold(household.id)
                                        }
                                    >
                                        Open {household.name}
                                    </Button>
                                </div>
                            ))}

                            <div className="pt-4">
                                <Button
                                    variant="outline"
                                    onClick={handleCreateHousehold}
                                    className="w-full"
                                >
                                    Create New Household
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </KasanaAppLayout>
        </>
    );
}
