import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { cornersCss, readCorners } from '@tools/output/corners.output';

const utilities = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'config', 'utilities.config.json'), 'utf-8')
);

describe('continuous corners', () => {
    it('changes nothing unless asked', () => {
        expect(cornersCss(undefined, utilities)).toBe('');
        expect(cornersCss('round', utilities)).toBe('');
        expect(cornersCss('bevel', utilities)).toBe('');
        expect(readCorners('squircle')).toBe('squircle');
        expect(readCorners(null)).toBe('round');
    });

    it('wraps everything in a support test', () => {
        const css = cornersCss('squircle', utilities);
        expect(css).toContain('@supports (corner-shape: squircle) {');
        expect(css).toMatch(/\*,\n  \*::before,\n  \*::after \{\n    corner-shape: squircle;/);
        expect(css.trim().endsWith('}')).toBe(true);
    });

    it('keeps circles and pills round', () => {
        const css = cornersCss('squircle', utilities);
        expect(css).toMatch(/\.rounded-very,\n  \.rounded-full,\n  \.rounded-half \{\n    corner-shape: round;/);
        expect(css).not.toContain('--rounded-full');
        expect(css).not.toContain('--rounded-very');
    });

    it('grows the other radii by a third, and leaves a zero radius alone', () => {
        const css = cornersCss('squircle', utilities);
        expect(css).toContain('.rounded-lg { border-radius: 16px !important; }');
        expect(css).toContain('.rounded-md { border-radius: 10.67px !important; }');
        expect(css).toContain('.rounded-xs { border-radius: 2.67px !important; }');
        expect(css).toContain('.rounded { border-radius: 10.67px !important; }');
        expect(css).not.toContain('.rounded-square {');
        // not exported: no variable to grow
        expect(css).not.toContain(':root');
        const exported = cornersCss('squircle', utilities.map((u: { prefix: string }) => (u.prefix === 'rounded' ? { ...u, export: 'variations' } : u)));
        expect(exported).toContain('--rounded-lg: 16px;');
        expect(exported).not.toContain('--rounded-square');
    });

    it('reads any utility that sets border-radius, and only those', () => {
        const css = cornersCss('squircle', [
            { prefix: 'r', declaration: 'border-radius: ${value}', export: 'variations', variations: { a: '6px', pill: '999px', em: '1em' } },
            { prefix: 'size', declaration: 'font-size: ${value}', variations: { md: '16px' } },
        ]);
        expect(css).toContain('--r-a: 8px;');
        expect(css).toContain('.r-pill {');
        expect(css).not.toContain('--r-em');
        expect(css).not.toContain('--size-md');
    });

    it('still gives the shape without a radius utility', () => {
        const css = cornersCss('squircle', []);
        expect(css).toContain('corner-shape: squircle;');
        expect(css).not.toContain(':root');
    });
});
