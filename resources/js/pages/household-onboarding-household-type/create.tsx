import { EmojiType } from '@/components/atoms/EmojiIcon';
import { SelectionCard } from '@/components/molecules/SelectionCard';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHouseholdType from '@/routes/onboarding/household-type';
import type { HouseholdOnboarding, HouseholdTypeOption } from '@/types';
import { Form, Head, router } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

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
    const [selectedType, setSelectedType] = useState<number | null>(
        initialSelectedType ?? null,
    );

    return (
        <>
            <Head title="What describes your household?" />
            <HouseholdCreationLayout
                currentStep={currentStep}
                title="Who lives here?"
                description="We'll tailor the cleaning load accordingly"
                totalSteps={totalSteps}
                showBack={!!backUrl}
                onBack={() => backUrl && router.visit(backUrl)}
                footer={
                    <Button
                        type="submit"
                        form="household-type-form"
                        className="w-full"
                        size="lg"
                        disabled={selectedType === null}
                    >
                        Continue <ChevronRight />
                    </Button>
                }
            >
                <Form
                    {...onboardingHouseholdType.store.form(householdOnboarding)}
                    id="household-type-form"
                    disableWhileProcessing
                    className="flex min-h-full flex-1 flex-col"
                >
                    {({ errors }) => (
                        <>
                            <div className="grid grid-cols-2 gap-3">
                                {householdTypes.map((type) => (
                                    <SelectionCard
                                        key={type.value}
                                        emoji={type.icon as EmojiType}
                                        label={type.label}
                                        description={
                                            householdTypeDescriptions[
                                                type.name
                                            ] || type.name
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
                                <p className="mt-4 text-center text-sm text-destructive">
                                    {errors.type}
                                </p>
                            )}
                        </>
                    )}
                </Form>
            </HouseholdCreationLayout>
        </>
    );
}
