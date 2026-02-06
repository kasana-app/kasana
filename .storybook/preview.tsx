import type { Preview } from '@storybook/react-vite';
import React from 'react';
import '../resources/css/app.css';

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        backgrounds: {
            default: 'dark',
            values: [
                { name: 'dark', value: '#0c0a09' },
                { name: 'light', value: '#fafaf9' },
            ],
        },
        layout: 'centered',
        a11y: {
            test: 'todo',
        },
    },
    globalTypes: {
        theme: {
            description: 'Global theme for components',
            defaultValue: 'dark',
            toolbar: {
                title: 'Theme',
                icon: 'circlehollow',
                items: [
                    { value: 'light', icon: 'sun', title: 'Light' },
                    { value: 'dark', icon: 'moon', title: 'Dark' },
                ],
                dynamicTitle: true,
            },
        },
    },
    decorators: [
        (Story, context) => {
            const theme = context.globals.theme || 'dark';

            // Apply theme class to html element
            React.useEffect(() => {
                const htmlElement = document.documentElement;
                if (theme === 'light') {
                    htmlElement.classList.remove('dark');
                    htmlElement.classList.add('light');
                } else {
                    htmlElement.classList.remove('light');
                    htmlElement.classList.add('dark');
                }
            }, [theme]);

            return (
                <div className={theme === 'dark' ? 'dark' : 'light'}>
                    <Story />
                </div>
            );
        },
    ],
};

export default preview;
