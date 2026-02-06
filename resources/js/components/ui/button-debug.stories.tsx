import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './button';

const meta = {
    title: 'Debug/Button Colors',
    parameters: {
        layout: 'padded',
    },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Debug story to see actual background and text colors
 */
export const ColorDebug: Story = {
    render: () => (
        <div className="space-y-12">
            {/* Light Mode */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Light Mode</h2>
                
                <div className="space-y-4">
                    <div className="space-y-2">
                        <h3 className="font-semibold">Default (Primary)</h3>
                        <Button variant="default">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-primary (should be Terracotta-600: #c9593a)</div>
                            <div>text: text-primary-foreground (should be white)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Secondary</h3>
                        <Button variant="secondary">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-secondary (should be Sage-500: #5a7d5d)</div>
                            <div>text: text-secondary-foreground (should be white)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Outline</h3>
                        <Button variant="outline">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-background (should be Stone-50: #fafaf9)</div>
                            <div>text: inherits foreground (should be Stone-900: #1c1917)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Ghost</h3>
                        <Button variant="ghost">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: transparent</div>
                            <div>text: inherits foreground (should be Stone-900: #1c1917)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Link</h3>
                        <Button variant="link">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: transparent</div>
                            <div>text: text-primary (should be Terracotta-600: #c9593a)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Destructive</h3>
                        <Button variant="destructive">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-destructive (should be #dc4a4a)</div>
                            <div>text: text-white</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dark Mode */}
            <div className="dark space-y-4 rounded-lg bg-background p-6">
                <h2 className="text-2xl font-bold">Dark Mode</h2>
                
                <div className="space-y-4">
                    <div className="space-y-2">
                        <h3 className="font-semibold">Default (Primary)</h3>
                        <Button variant="default">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-primary (should be Terracotta-500: #dc7046)</div>
                            <div>text: text-primary-foreground (should be white)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Secondary</h3>
                        <Button variant="secondary">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-secondary (should be Sage-800: #314134)</div>
                            <div>text: text-secondary-foreground (should be Sage-100: #e4ebe4)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Outline</h3>
                        <Button variant="outline">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-background (should be Stone-950: #0c0a09)</div>
                            <div>text: inherits foreground (should be Stone-100: #f5f5f4)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Ghost</h3>
                        <Button variant="ghost">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: transparent</div>
                            <div>text: inherits foreground (should be Stone-100: #f5f5f4)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Link</h3>
                        <Button variant="link">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: transparent</div>
                            <div>text: text-primary (should be Terracotta-500: #dc7046)</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold">Destructive</h3>
                        <Button variant="destructive">Button Text</Button>
                        <div className="text-xs font-mono">
                            <div>bg: bg-destructive (should be #dc4a4a)</div>
                            <div>text: text-white</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ),
};
