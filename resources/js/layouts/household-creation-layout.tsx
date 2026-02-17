import { Heading } from '@/components/atoms/Heading';
import { Text } from '@/components/atoms/Text';
import { ProgressBar } from '@/components/molecules/ProgressBar';
import { router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { type PropsWithChildren, type ReactNode } from 'react';

/**
 * HouseholdCreationLayout
 *
 * Clean, focused layout for household creation flow.
 * Matches kasana-registration.jsx prototype (lines 422-471).
 *
 * Features:
 * - Back button + step indicator in header
 * - Visual progress bar
 * - Left-aligned title and description
 * - Scrollable content area with full height
 * - Navigation buttons at layout bottom (not after content)
 * - Responsive max-width (max-w-4xl)
 * - Clean, distraction-free design
 */

interface HouseholdCreationLayoutProps {
    /** Page title */
    title?: string;
    /** Page description */
    description?: string;
    /** Show back button */
    showBack?: boolean;
    /** Custom back handler (defaults to browser back) */
    onBack?: () => void;
    /** Current step number (1-indexed) */
    currentStep?: number;
    /** Total number of steps */
    totalSteps?: number;
    /** Fixed footer content (e.g. Continue button) — always visible above mobile browser chrome */
    footer?: ReactNode;
}

export default function HouseholdCreationLayout({
    children,
    footer,
    title,
    description,
    showBack = true,
    onBack,
    currentStep,
    totalSteps,
}: PropsWithChildren<HouseholdCreationLayoutProps>) {
    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            router.visit('/dashboard');
        }
    };

    return (
        <div className="bg-weaker flex h-svh flex-col">
            {/* Scrollable main area */}
            <div className="mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col px-6 pt-6">
                {/* Header: Back + Step Text + Spacer */}
                <div className="mb-2 flex items-center justify-between">
                    {showBack && (
                        <button
                            onClick={handleBack}
                            className="flex items-center gap-2"
                        >
                            <ArrowLeft className="h-5 w-5 text-muted-foreground" />
                        </button>
                    )}
                    {currentStep && totalSteps && (
                        <Text size="sm" className="text-muted-foreground">
                            Step {currentStep} of {totalSteps}
                        </Text>
                    )}
                    {showBack ? <div className="w-10" /> : <div />}
                </div>

                {/* Progress Bar */}
                {currentStep && totalSteps && (
                    <div className="mb-8">
                        <ProgressBar current={currentStep} total={totalSteps} />
                    </div>
                )}

                {/* Title + Description - LEFT ALIGNED */}
                {title && (
                    <div className="mb-6">
                        <Heading level={3} className="mb-2 text-foreground">
                            {title}
                        </Heading>
                        {description && (
                            <Text size="sm" className="text-muted-foreground">
                                {description}
                            </Text>
                        )}
                    </div>
                )}

                {/* Scrollable Content Area - min-h-0 is required for Chrome flex+overflow to work */}
                {/* pb-16 ensures content scrolls fully clear of the footer gradient before hitting bottom */}
                <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-16">
                    {children}
                </div>
            </div>

            {/* Footer — pinned to bottom of viewport, always visible above mobile browser chrome. */}
            {footer && (
                <div className="relative mx-auto w-full max-w-4xl px-6 pt-6 pb-6">
                    <div className="pointer-events-none absolute -top-12 right-0 left-0 h-12 bg-gradient-to-t from-stone-50 to-transparent dark:from-stone-950" />
                    {footer}
                </div>
            )}
        </div>
    );
}
