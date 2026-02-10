#!/usr/bin/env node

/**
 * Generate favicon files from SVG source
 * Creates: favicon.ico, apple-touch-icon.png, and various PNG sizes
 */

import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import process from 'process';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const publicDir = join(__dirname, '..', 'public');

const svgPath = join(publicDir, 'favicon.svg');
const svgBuffer = readFileSync(svgPath);

async function generateFavicons() {
    console.log('📦 Generating favicon files...\n');

    try {
        // Generate PNG files at various sizes
        const sizes = [
            { size: 16, name: 'favicon-16x16.png' },
            { size: 32, name: 'favicon-32x32.png' },
            { size: 48, name: 'favicon-48x48.png' },
            { size: 180, name: 'apple-touch-icon.png' },
            { size: 192, name: 'android-chrome-192x192.png' },
            { size: 512, name: 'android-chrome-512x512.png' },
        ];

        for (const { size, name } of sizes) {
            await sharp(svgBuffer)
                .resize(size, size)
                .png()
                .toFile(join(publicDir, name));
            console.log(`✅ Generated ${name} (${size}x${size})`);
        }

        // Generate ICO file (using 32x32 PNG)
        // Modern browsers support PNG-based ICO files
        // For full multi-resolution ICO support, use a dedicated ICO encoder library
        const ico32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
        writeFileSync(join(publicDir, 'favicon.ico'), ico32);
        console.log('✅ Generated favicon.ico (32x32)');

        console.log('\n✨ All favicon files generated successfully!');
        console.log('\n📝 Files created:');
        console.log('   - favicon.ico (legacy browsers)');
        console.log('   - favicon-16x16.png');
        console.log('   - favicon-32x32.png');
        console.log('   - favicon-48x48.png');
        console.log('   - apple-touch-icon.png (iOS)');
        console.log('   - android-chrome-192x192.png (Android)');
        console.log('   - android-chrome-512x512.png (PWA)');
    } catch (error) {
        console.error('❌ Error generating favicons:', error);
        process.exit(1);
    }
}

generateFavicons();
