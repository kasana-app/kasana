import { EmojiType } from '@/components/atoms/EmojiIcon';
import { Text } from '@/components/atoms/Text';
import { SelectionCard } from '@/components/molecules/SelectionCard';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHomeType from '@/routes/onboarding/home-type';
import type { HomeTypeOption, HouseholdOnboarding } from '@/types';
import { Form, Head } from '@inertiajs/react';
import { ChevronRight, LoaderCircle } from 'lucide-react';
import { useState } from 'react';

export interface HomeTypeCreateProps {
    householdOnboarding: HouseholdOnboarding;
    homeTypes: HomeTypeOption[];
    currentStep: number;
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
    backUrl,
    selectedType: initialSelectedType,
}: HomeTypeCreateProps) {
    const [selectedType, setSelectedType] = useState<number | null>(
        initialSelectedType ?? null,
    );

    return (
        <>
            <Head title="What type of household is it?" />
            <HouseholdCreationLayout
                currentStep={currentStep}
                title="What type of household is it?"
                description="This helps AI understand your space better"
                totalSteps={3}
                showBack={!!backUrl}
                onBack={() => {
                    if (backUrl) {
                        window.location.href = backUrl;
                    }
                }}
            >
                <Form
                    {...onboardingHomeType.store.form(householdOnboarding.id)}
                    disableWhileProcessing
                    className="flex flex-1 flex-col"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid grid-cols-2 gap-3">
                                {homeTypes.map((type) => (
                                    <SelectionCard
                                        key={type.value}
                                        emoji={type.icon as EmojiType}
                                        label={type.label}
                                        description={
                                            homeTypeDescriptions[type.name] ||
                                            type.name
                                        }
                                        selected={selectedType === type.value}
                                        onSelect={() =>
                                            setSelectedType(type.value)
                                        }
                                    />
                                ))}
                            </div>

                            <input
                                type="hidden"
                                name="type"
                                value={selectedType ?? ''}
                            />

                            {errors.type && (
                                <Text
                                    size="sm"
                                    className="mt-4 text-center text-destructive"
                                >
                                    {errors.type}
                                </Text>
                            )}

                            <div className="mt-auto pt-8">
                                <Button
                                    type="submit"
                                    className="w-full py-6"
                                    size="lg"
                                    disabled={
                                        processing || selectedType === null
                                    }
                                >
                                    {processing && (
                                        <LoaderCircle className="h-4 w-4 animate-spin" />
                                    )}
                                    Continue <ChevronRight />
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </HouseholdCreationLayout>
        </>
    );
}
