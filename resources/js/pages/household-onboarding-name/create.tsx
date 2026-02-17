import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHouseholdName from '@/routes/onboarding/household-name';
import type { HouseholdOnboarding } from '@/types';
import { Form, Head } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

export interface HouseholdNameCreateProps {
    householdOnboarding: HouseholdOnboarding;
    currentStep: number;
    totalSteps: number;
    name?: string;
}

export default function CreateHouseholdNamePage({
    householdOnboarding,
    currentStep,
    totalSteps,
    name: initialName,
}: HouseholdNameCreateProps) {
    const [name, setName] = useState<string>(initialName ?? '');

    return (
        <>
            <Head title="What should we call your household?" />
            <HouseholdCreationLayout
                currentStep={currentStep}
                title="What should we call your household?"
                description="Give your household a memorable name"
                totalSteps={totalSteps}
                showBack={false}
                footer={
                    <Button
                        type="submit"
                        form="household-name-form"
                        className="w-full py-6"
                        size="lg"
                        disabled={name.trim() === ''}
                    >
                        Continue <ChevronRight />
                    </Button>
                }
            >
                <Form
                    {...onboardingHouseholdName.store.form(
                        householdOnboarding.id,
                    )}
                    id="household-name-form"
                    disableWhileProcessing
                    className="flex flex-1 flex-col"
                >
                    {({ errors }) => (
                        <Input
                            type="text"
                            name="name"
                            placeholder="e.g., The Smith Family, Our Home, Johnson House"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoFocus
                            error={errors.name}
                        />
                    )}
                </Form>
            </HouseholdCreationLayout>
        </>
    );
}
