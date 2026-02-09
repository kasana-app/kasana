import { type PropsWithChildren } from 'react';

interface OnboardingLayoutProps {
    title?: string;
    description?: string;
}

export default function KasanaEmptyLayout({
    children,
}: PropsWithChildren<OnboardingLayoutProps>) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-stone-950 p-6 md:p-10">
            <div className="flex min-h-svh w-full max-w-xl flex-col md:min-h-150">
                <div className="flex flex-1 flex-col">{children}</div>
            </div>
        </div>
    );
}
