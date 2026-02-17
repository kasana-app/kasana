import { EmojiType } from '@/components/atoms/EmojiIcon';
import { Text } from '@/components/atoms/Text';
import { SelectionCard } from '@/components/molecules/SelectionCard';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHomeType from '@/routes/onboarding/home-type';
import type { HomeTypeOption, HouseholdOnboarding } from '@/types';
import { Form, Head } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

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
                totalSteps={totalSteps}
                showBack={!!backUrl}
                onBack={() => {
                    if (backUrl) {
                        window.location.href = backUrl;
                    }
                }}
                footer={
                    <Button
                        type="submit"
                        form="home-type-form"
                        className="w-full py-6"
                        size="lg"
                        disabled={selectedType === null}
                    >
                        Continue <ChevronRight />
                    </Button>
                }
            >
                <Form
                    {...onboardingHomeType.store.form(householdOnboarding.id)}
                    id="home-type-form"
                    disableWhileProcessing
                    className="flex flex-1 flex-col"
                >
                    {({ errors }) => (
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
                        </>
                    )}
                </Form>
            </HouseholdCreationLayout>
        </>
    );
}
