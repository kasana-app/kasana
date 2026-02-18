import { EmojiType } from '@/components/atoms/EmojiIcon';
import { Text } from '@/components/atoms/Text';
import { SelectionCard } from '@/components/molecules/SelectionCard';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHomeType from '@/routes/onboarding/home-type';
import type { HomeTypeOption, HouseholdOnboarding } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { ChevronRight, LoaderCircle } from 'lucide-react';

export interface HomeTypeCreateProps {
    householdOnboarding: HouseholdOnboarding;
    homeTypes: HomeTypeOption[];
    currentStep: number;
    totalSteps: number;
    backUrl?: string;
    selectedType?: number | null;
}

const homeTypeDescriptions: Record<string, string> = {
    Apartment: 'Multi-unit building',
    House: 'Single-family home',
    Studio: 'Open-plan living space',
    Townhouse: 'Multi-story attached home',
};

export default function CreateHouseholdOnboardingHomeTypePage({
    householdOnboarding,
    homeTypes,
    currentStep,
    totalSteps,
    backUrl,
    selectedType: initialSelectedType,
}: HomeTypeCreateProps) {
    const { data, setData, post, processing, errors } = useForm<{
        type: number | string;
    }>({
        type: initialSelectedType ?? '',
    });

    const storeUrl = onboardingHomeType.store.url(householdOnboarding.id);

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
            <Head title="What type of household is it?" />
            <HouseholdCreationLayout
                currentStep={currentStep}
                title="What type of household is it?"
                description="This helps AI understand your space better"
                totalSteps={totalSteps}
                showBack={!!backUrl}
                onBack={handleBack}
                footer={
                    <Button
                        type="submit"
                        form="home-type-form"
                        className="w-full py-6"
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
                    id="home-type-form"
                    onSubmit={submit}
                    className="flex flex-1 flex-col"
                >
                    <div className="grid grid-cols-2 gap-3">
                        {homeTypes.map((type) => (
                            <SelectionCard
                                key={type.value}
                                emoji={type.icon as EmojiType}
                                label={type.label}
                                description={
                                    homeTypeDescriptions[type.name] || type.name
                                }
                                selected={data.type === type.value}
                                onSelect={() => setData('type', type.value)}
                            />
                        ))}
                    </div>

                    <input type="hidden" name="type" value={data.type} />

                    {errors.type && (
                        <Text
                            size="sm"
                            className="mt-4 text-center text-destructive"
                        >
                            {errors.type}
                        </Text>
                    )}
                </form>
            </HouseholdCreationLayout>
        </>
    );
}
