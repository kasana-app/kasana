import { Button } from '@/components/ui/button';
import HouseholdCreationLayout from '@/layouts/household-creation-layout';
import onboardingHousehold from '@/routes/onboarding/household';
import { Form, Head } from '@inertiajs/react';
import { ChevronRight, LoaderCircle } from 'lucide-react';

export interface HomeTypeCreateProps {
    backUrl?: string;
}

export default function CreateHouseholdOnboardingHomeTypePage({
    backUrl,
}: HomeTypeCreateProps) {
    return (
        <>
            <Head title="What type of household is it?" />
            <HouseholdCreationLayout
                currentStep={1}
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
                    {...onboardingHousehold.store.form}
                    disableWhileProcessing
                    className="flex flex-1 flex-col"
                >
                    {({ processing }) => (
                        <>
                            <div className="">Hello Mundo!</div>

                            <div className="mt-auto pt-8">
                                <Button
                                    type="submit"
                                    className="w-full py-6"
                                    size="lg"
                                    disabled={processing}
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
