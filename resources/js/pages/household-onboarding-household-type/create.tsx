import { EmojiType } from '@/components/atoms/EmojiIcon';
import { SelectionCard } from '@/components/molecules/SelectionCard';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHouseholdType from '@/routes/onboarding/household-type';
import type { HouseholdOnboarding, HouseholdTypeOption } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { ChevronRight, LoaderCircle } from 'lucide-react';

export interface HouseholdTypeCreateProps {
    householdOnboarding: HouseholdOnboarding;
    householdTypes: HouseholdTypeOption[];
    currentStep: number;
    totalSteps: number;
    backUrl?: string;
    selectedType?: number | null;
}

const householdTypeDescriptions: Record<string, string> = {
    Solo: 'Living alone',
    Couple: 'Two people sharing a home',
    Family: 'Parents and children',
    Roommates: 'Friends or acquaintances sharing',
    Vacation: 'Holiday or vacation property',
    ShortTermRental: 'Airbnb or short-term rental',
};

export default function Create({
    householdOnboarding,
    householdTypes,
    currentStep,
    totalSteps,
    backUrl,
    selectedType: initialSelectedType,
}: HouseholdTypeCreateProps) {
    const { data, setData, post, processing, errors } = useForm<{
        type: number | string;
    }>({
        type: initialSelectedType ?? '',
    });

    const storeUrl = onboardingHouseholdType.store.url(householdOnboarding);

    function submit(e: React.SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        post(storeUrl);
    }

    function handleBack() {
        if (!backUrl) {
            return;
        }

        const unchanged = data.type === (initialSelectedType ?? '');

        if (unchanged) {
            router.visit(backUrl);
            return;
        }

        router.post(storeUrl, { type: data.type, navigate_back: true });
    }

    return (
        <>
            <Head title="What describes your household?" />
            <HouseholdCreationLayout
                currentStep={currentStep}
                title="Who lives here?"
                description="We'll tailor the cleaning load accordingly"
                totalSteps={totalSteps}
                showBack={!!backUrl}
                onBack={handleBack}
                footer={
                    <Button
                        type="submit"
                        form="household-type-form"
                        className="w-full"
                        size="lg"
                        disabled={processing || data.type === ''}
                    >
                        {processing && (
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                        )}
                        Continue <ChevronRight />
                    </Button>
                }
            >
                <form
                    id="household-type-form"
                    onSubmit={submit}
                    className="flex min-h-full flex-1 flex-col"
                >
                    <div className="grid grid-cols-2 gap-3">
                        {householdTypes.map((type) => (
                            <SelectionCard
                                key={type.value}
                                emoji={type.icon as EmojiType}
                                label={type.label}
                                description={
                                    householdTypeDescriptions[type.name] ||
                                    type.name
                                }
                                selected={data.type === type.value}
                                onSelect={() => setData('type', type.value)}
                            />
                        ))}
                    </div>

                    <input type="hidden" name="type" value={data.type} />

                    {errors.type && (
                        <p className="mt-4 text-center text-sm text-destructive">
                            {errors.type}
                        </p>
                    )}
                </form>
            </HouseholdCreationLayout>
        </>
    );
}
