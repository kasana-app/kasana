import { Heading } from '@/components/atoms/Heading';
import { Text } from '@/components/atoms/Text';
import { router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { type PropsWithChildren } from 'react';

/**
 * HouseholdCreationLayout
 *
 * Clean, focused layout for household creation flow.
 * Inspired by onboarding/registration design.
 *
 * Features:
 * - Centered content with max-width
 * - Logo and back button
 * - Optional title and description
 * - Optional progress indicator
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
    /** Optional progress text (e.g., "Step 1 of 3") */
    progress?: string;
}

export default function HouseholdCreationLayout({
    children,
    title,
    description,
    showBack = true,
    onBack,
    progress,
}: PropsWithChildren<HouseholdCreationLayoutProps>) {
    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            router.visit('/dashboard');
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-stone-950">
            {/* Header with Logo and Back Button */}
            <div className="sticky top-0 z-10 border-b border-stone-800 bg-stone-950">
                <div className="mx-auto flex h-16 w-full max-w-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    {/* Back Button */}
                    {showBack && (
                        <button
                            onClick={handleBack}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-stone-400 transition-colors hover:bg-stone-800 hover:text-stone-100"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span className="text-sm">Back</span>
                        </button>
                    )}

                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="text-2xl">🏡</div>
                        <Text
                            size="lg"
                            weight="bold"
                            className="text-stone-100"
                        >
                            Kasana
                        </Text>
                    </div>

                    {/* Spacer to keep logo centered when back button exists */}
                    {showBack && <div className="w-20"></div>}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-1 flex-col items-center justify-center p-6 md:p-10">
                <div className="w-full max-w-2xl space-y-8">
                    {/* Progress Indicator */}
                    {progress && (
                        <div className="text-center">
                            <Text size="sm" className="text-stone-500">
                                {progress}
                            </Text>
                        </div>
                    )}

                    {/* Title and Description */}
                    {title && (
                        <div className="space-y-3 text-center">
                            <Heading level={2} className="text-stone-100">
                                {title}
                            </Heading>
                            {description && (
                                <Text size="base" className="text-stone-400">
                                    {description}
                                </Text>
                            )}
                        </div>
                    )}

                    {/* Page Content */}
                    <div className="flex flex-col">{children}</div>
                </div>
            </div>
        </div>
    );
}
