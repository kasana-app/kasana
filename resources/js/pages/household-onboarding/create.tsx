import { EmojiIcon, Heading } from '@/components';
import { Button } from '@/components/ui/button';
import KasanaEmptyLayout from '@/layouts/kasana-empty-layout';
import onboardingHousehold from '@/routes/onboarding/household';
import { Form, Head } from '@inertiajs/react';
import { ArrowRight, LoaderCircle } from 'lucide-react';

export default function CreateHouseholdOnboardingHomeTypePage() {
    return (
        <>
            <Head title="What type of household is it?" />
            <KasanaEmptyLayout>
                <Form
                    {...onboardingHousehold.store.form()}
                    disableWhileProcessing
                    className="flex flex-1 flex-col"
                >
                    {({ processing }) => (
                        <>
                            <div className="flex min-h-96 flex-col justify-between space-y-4">
                                <div className="flex flex-1 flex-col justify-between">
                                    <div>
                                        <Heading
                                            level={2}
                                            className="text-center dark:text-stone-100"
                                        >
                                            Welcome to Kasana!
                                        </Heading>
                                        <p className="text-center text-muted-foreground">
                                            Let's set up your home in 2 minutes.
                                        </p>
                                        <p className="text-center text-muted-foreground">
                                            AI will create a personalized
                                            cleaning schedule.
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-center">
                                        <EmojiIcon emoji={'sparkles'} />
                                        <span className="ml-2 text-center text-xs font-semibold tracking-widest text-secondary uppercase">
                                            Generate Your AI Cleaning Schedule
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <Button
                                        type="submit"
                                        className="w-full py-7"
                                        size="lg"
                                        disabled={processing}
                                    >
                                        {processing && (
                                            <LoaderCircle className="h-4 w-4 animate-spin" />
                                        )}
                                        Let's go <ArrowRight />
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </Form>
            </KasanaEmptyLayout>
        </>
    );
}
