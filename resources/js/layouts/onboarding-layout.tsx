import { Heading } from '@/components/atoms/Heading';
import { Text } from '@/components/atoms/Text';
import { type PropsWithChildren } from 'react';

interface OnboardingLayoutProps {
    title?: string;
    description?: string;
}

export default function OnboardingLayout({
    children,
    title,
    description,
}: PropsWithChildren<OnboardingLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-stone-950 p-6 md:p-10">
            <div className="flex min-h-svh w-full max-w-xl flex-col md:min-h-[600px]">
                {title && (
                    <div className="mb-8 space-y-2 text-center">
                        <Heading level={3} className="text-stone-100">
                            {title}
                        </Heading>
                        {description && (
                            <Text size="sm" className="text-stone-400">
                                {description}
                            </Text>
                        )}
                    </div>
                )}
                <div className="flex flex-1 flex-col">{children}</div>
            </div>
        </div>
    );
}
