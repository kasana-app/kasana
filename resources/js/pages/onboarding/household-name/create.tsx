import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHouseholdName from '@/routes/onboarding/household-name';
import type { HouseholdOnboarding } from '@/types';
import { Form, Head } from '@inertiajs/react';
import { ChevronRight, LoaderCircle } from 'lucide-react';
import { useState } from 'react';

export interface HouseholdNameCreateProps {
    householdOnboarding: HouseholdOnboarding;
    currentStep: number;
    backUrl?: string;
    name?: string;
}

export default function CreateHouseholdNamePage({
    householdOnboarding,
    currentStep,
    backUrl,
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
                totalSteps={3}
                showBack={!!backUrl}
                onBack={() => {
                    if (backUrl) {
                        window.location.href = backUrl;
                    }
                }}
            >
                <Form
                    {...onboardingHouseholdName.store.form(
                        householdOnboarding.id,
                    )}
                    disableWhileProcessing
                    className="flex flex-1 flex-col"
                >
                    {({ processing, errors }) => (
                        <>
                            <Input
                                type="text"
                                name="name"
                                placeholder="e.g., The Smith Family, Our Home, Johnson House"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus
                                error={errors.name}
                            />

                            <div className="mt-auto pt-8">
                                <Button
                                    type="submit"
                                    className="w-full py-6"
                                    size="lg"
                                    disabled={processing || name.trim() === ''}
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
