import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Design System/Colors',
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// Kasana Color Scales
const terracottaScale = [
    { name: '50', value: '#fdf6f3' },
    { name: '100', value: '#fbe8e1' },
    { name: '200', value: '#f8d5c7' },
    { name: '300', value: '#f2b8a2' },
    { name: '400', value: '#e8926f' },
    { name: '500', value: '#dc7046' },
    { name: '600', value: '#c9593a' },
    { name: '700', value: '#a84830' },
    { name: '800', value: '#8a3d2c' },
    { name: '900', value: '#723629' },
    { name: '950', value: '#3d1a12' },
];

const sageScale = [
    { name: '50', value: '#f4f7f4' },
    { name: '100', value: '#e4ebe4' },
    { name: '200', value: '#c9d7ca' },
    { name: '300', value: '#a3baa5' },
    { name: '400', value: '#7a9a7d' },
    { name: '500', value: '#5a7d5d' },
    { name: '600', value: '#46634a' },
    { name: '700', value: '#3a503d' },
    { name: '800', value: '#314134' },
    { name: '900', value: '#29362c' },
    { name: '950', value: '#141d16' },
];

const stoneScale = [
    { name: '50', value: '#fafaf9' },
    { name: '100', value: '#f5f5f4' },
    { name: '200', value: '#e7e5e4' },
    { name: '300', value: '#d6d3d1' },
    { name: '400', value: '#a8a29e' },
    { name: '500', value: '#78716c' },
    { name: '600', value: '#57534e' },
    { name: '700', value: '#44403c' },
    { name: '800', value: '#292524' },
    { name: '900', value: '#1c1917' },
    { name: '950', value: '#0c0a09' },
];

export const KasanaPalette: Story = {
    render: () => (
        <div className="space-y-12 bg-background p-8">
            <div>
                <h1 className="mb-2 font-display text-4xl font-bold">
                    Kasana Color Palette
                </h1>
                <p className="text-muted-foreground">
                    Warm productivity — Terracotta (primary), Sage (secondary),
                    Stone (neutrals)
                </p>
            </div>

            {/* Terracotta Scale */}
            <div>
                <h2 className="mb-4 font-display text-2xl font-semibold text-terracotta-500">
                    Terracotta — Primary, Warmth, Completion
                </h2>
                <div className="grid grid-cols-11 gap-2">
                    {terracottaScale.map((color) => (
                        <div key={color.name} className="space-y-2">
                            <div
                                className="h-24 rounded-lg shadow-sm ring-1 ring-black/5"
                                style={{ backgroundColor: color.value }}
                            />
                            <div className="text-center">
                                <div className="text-xs font-medium">
                                    {color.name}
                                </div>
                                <code className="text-[10px] text-muted-foreground">
                                    {color.value}
                                </code>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Sage Scale */}
            <div>
                <h2 className="mb-4 font-display text-2xl font-semibold text-sage-400">
                    Sage — Secondary, Balance, Nature
                </h2>
                <div className="grid grid-cols-11 gap-2">
                    {sageScale.map((color) => (
                        <div key={color.name} className="space-y-2">
                            <div
                                className="h-24 rounded-lg shadow-sm ring-1 ring-black/5"
                                style={{ backgroundColor: color.value }}
                            />
                            <div className="text-center">
                                <div className="text-xs font-medium">
                                    {color.name}
                                </div>
                                <code className="text-[10px] text-muted-foreground">
                                    {color.value}
                                </code>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stone Scale */}
            <div>
                <h2 className="mb-4 font-display text-2xl font-semibold">
                    Stone — Neutrals, Warm Grays
                </h2>
                <div className="grid grid-cols-11 gap-2">
                    {stoneScale.map((color) => (
                        <div key={color.name} className="space-y-2">
                            <div
                                className="h-24 rounded-lg shadow-sm ring-1 ring-black/5"
                                style={{ backgroundColor: color.value }}
                            />
                            <div className="text-center">
                                <div className="text-xs font-medium">
                                    {color.name}
                                </div>
                                <code className="text-[10px] text-muted-foreground">
                                    {color.value}
                                </code>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Special Colors */}
            <div>
                <h2 className="mb-4 font-display text-2xl font-semibold">
                    Gamification & Status
                </h2>
                <div className="grid grid-cols-4 gap-4">
                    <div className="space-y-2">
                        <div className="flex h-20 items-center justify-center rounded-lg bg-[#f59e0b] text-sm font-semibold text-white">
                            🔥 Streak
                        </div>
                        <code className="block text-center text-xs">
                            #f59e0b
                        </code>
                    </div>
                    <div className="space-y-2">
                        <div className="flex h-20 items-center justify-center rounded-lg bg-[#a855f7] text-sm font-semibold text-white">
                            ⭐ Achievement
                        </div>
                        <code className="block text-center text-xs">
                            #a855f7
                        </code>
                    </div>
                    <div className="space-y-2">
                        <div className="flex h-20 items-center justify-center rounded-lg bg-[#e9a23b] text-sm font-semibold text-white">
                            ⚠ Warning
                        </div>
                        <code className="block text-center text-xs">
                            #e9a23b
                        </code>
                    </div>
                    <div className="space-y-2">
                        <div className="flex h-20 items-center justify-center rounded-lg bg-[#dc4a4a] text-sm font-semibold text-white">
                            ❌ Error
                        </div>
                        <code className="block text-center text-xs">
                            #dc4a4a
                        </code>
                    </div>
                </div>
            </div>
        </div>
    ),
};

export const AllColors: Story = {
    render: () => {
        const colorTokens = [
            {
                name: 'Background',
                className: 'bg-background text-foreground',
                description: 'Page background',
            },
            {
                name: 'Foreground',
                className: 'bg-foreground text-background',
                description: 'Main text color',
            },
            {
                name: 'Primary',
                className: 'bg-primary text-primary-foreground',
                description: 'Primary actions',
            },
            {
                name: 'Secondary',
                className: 'bg-secondary text-secondary-foreground',
                description: 'Secondary actions',
            },
            {
                name: 'Muted',
                className: 'bg-muted text-muted-foreground',
                description: 'Subtle backgrounds',
            },
            {
                name: 'Accent',
                className: 'bg-accent text-accent-foreground',
                description: 'Accented elements',
            },
            {
                name: 'Destructive',
                className: 'bg-destructive text-white',
                description: 'Destructive actions',
            },
            {
                name: 'Card',
                className: 'bg-card text-card-foreground border border-border',
                description: 'Card backgrounds',
            },
            {
                name: 'Popover',
                className:
                    'bg-popover text-popover-foreground border border-border',
                description: 'Popover backgrounds',
            },
        ];

        return (
            <div className="space-y-8 p-8">
                <div>
                    <h1 className="mb-2 text-3xl font-bold">Color System</h1>
                    <p className="text-muted-foreground">
                        Semantic color tokens with automatic light/dark mode
                        support
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {colorTokens.map(({ name, className, description }) => (
                        <div key={name} className="space-y-2">
                            <div
                                className={`rounded-lg p-6 ${className} flex min-h-32 items-center justify-center`}
                            >
                                <div className="text-center">
                                    <div className="text-lg font-semibold">
                                        {name}
                                    </div>
                                    <div className="mt-1 text-sm opacity-75">
                                        {description}
                                    </div>
                                </div>
                            </div>
                            <code className="block rounded bg-muted p-2 text-xs">
                                className="
                                {className.split(' ').slice(0, 2).join(' ')}"
                            </code>
                        </div>
                    ))}
                </div>

                <div className="mt-8 border-t pt-8">
                    <h2 className="mb-4 text-2xl font-bold">Utility Colors</h2>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                            <div className="flex h-20 items-center justify-center rounded-lg bg-border text-sm">
                                Border
                            </div>
                            <code className="block rounded bg-muted p-2 text-xs">
                                border-border
                            </code>
                        </div>
                        <div className="space-y-2">
                            <div className="flex h-20 items-center justify-center rounded-lg bg-input text-sm">
                                Input
                            </div>
                            <code className="block rounded bg-muted p-2 text-xs">
                                border-input
                            </code>
                        </div>
                        <div className="space-y-2">
                            <div className="flex h-20 items-center justify-center rounded-lg bg-ring text-sm">
                                Ring
                            </div>
                            <code className="block rounded bg-muted p-2 text-xs">
                                ring-ring
                            </code>
                        </div>
                    </div>
                </div>
            </div>
        );
    },
};

export const ThemeComparison: Story = {
    render: () => (
        <div className="space-y-8 p-8">
            <h1 className="mb-4 text-3xl font-bold">Light vs Dark Mode</h1>

            <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold">
                        Light Mode (Default)
                    </h2>
                    <div className="space-y-3 rounded-lg border border-border bg-background p-6">
                        <div className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
                            Primary
                        </div>
                        <div className="rounded-md bg-secondary px-4 py-2 text-secondary-foreground">
                            Secondary
                        </div>
                        <div className="rounded-md bg-muted px-4 py-2 text-muted-foreground">
                            Muted
                        </div>
                        <div className="rounded-md bg-accent px-4 py-2 text-accent-foreground">
                            Accent
                        </div>
                    </div>
                </div>

                <div className="dark space-y-4">
                    <h2 className="text-xl font-semibold">Dark Mode</h2>
                    <div className="space-y-3 rounded-lg border border-border bg-background p-6">
                        <div className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
                            Primary
                        </div>
                        <div className="rounded-md bg-secondary px-4 py-2 text-secondary-foreground">
                            Secondary
                        </div>
                        <div className="rounded-md bg-muted px-4 py-2 text-muted-foreground">
                            Muted
                        </div>
                        <div className="rounded-md bg-accent px-4 py-2 text-accent-foreground">
                            Accent
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};
