import OnboardingLayout from '@/layouts/onboarding-layout';
import { Head } from '@inertiajs/react';

export default function Create() {
    return (
        <>
            <Head title="What describes your household?" />
            <OnboardingLayout
                title="What describes your household?"
                description="This helps us create a personalized cleaning plan"
            >
                <div className="text-center">
                    <p className="text-stone-400">
                        Step content will be built here (Step 1 of 5)
                    </p>
                </div>
            </OnboardingLayout>
        </>
    );
}
