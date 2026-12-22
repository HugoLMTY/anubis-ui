import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { init, config } from '@tools/config.tool';
import { setProjectRoot } from '@tools/fileStuff/config.file';

const readPreset = (name: string) => JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'config', 'presets', `${name}.colors.json`), 'utf-8')
);
const shadcn = readPreset('shadcn');
const anubis = readPreset('anubis');
const defaultColors = JSON.parse(
    fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'config', 'colors.config.json'), 'utf-8')
);

let root: string;
/** Logs are silent by default: un-silence them so warnings can be asserted */
const writeConfig = (c: object) =>
    fs.writeFileSync(path.join(root, 'anubis.config.json'), JSON.stringify({ global: { silent: false }, ...c }));
const writeFragment = (pkg: string, content: string) => {
    const dir = path.join(root, 'node_modules', pkg);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'anubis.force.json'), content);
};

beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'anubis-test-'));
    setProjectRoot(root);
    vi.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => {
    setProjectRoot(null);
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

describe.each([
    ['shadcn', shadcn],
    ['anubis', anubis],
])('extends "%s"', (name, preset) => {
    it('has the 27 names', () => {
        expect(Object.keys(preset)).toHaveLength(27);
        expect(preset.none).toEqual({ light: 'transparent', dark: 'transparent' });
    });

    it('uses the preset alone without colors', () => {
        writeConfig({ extends: name });
        expect(init().colors).toEqual(preset);
    });

    it('lets an app entry replace the preset entry', () => {
        writeConfig({ extends: name, colors: { primary: { light: '#111111', dark: '#222222' } } });
        const { colors } = init();
        expect(colors.primary).toEqual({ light: '#111111', dark: '#222222' });
        expect(colors.card).toEqual(preset.card);
        expect(Object.keys(colors)).toHaveLength(27);
    });

    it('adds new keys', () => {
        writeConfig({ extends: name, colors: { 'team-color-1': { light: '#ff0000', dark: '#aa0000' } } });
        const { colors } = init();
        expect(colors['team-color-1']).toEqual({ light: '#ff0000', dark: '#aa0000' });
        expect(Object.keys(colors)).toHaveLength(28);
    });

    it('removes a key set to null', () => {
        writeConfig({ extends: name, colors: { 'chart-5': null } });
        const { colors } = init();
        expect('chart-5' in colors).toBe(false);
        expect(Object.keys(colors)).toHaveLength(26);
    });

    it('does not report extends/packages as unknown keys', () => {
        writeConfig({ extends: name, packages: [] });
        init();
        expect((console.log as any).mock.calls.flat().join('\n')).not.toContain('unknown config keys');
    });
});

describe('presets', () => {
    it('define the same names in the same order', () => {
        expect(Object.keys(anubis)).toEqual(Object.keys(shadcn));
    });

    it('leaves the shadcn yellow as it was', () => {
        expect(shadcn.primary).toEqual({ light: '#F5FB5F', dark: '#E9F149' });
        expect(shadcn['chart-1']).toEqual({ light: '#F5FB5F', dark: '#E9F149' });
    });
});

describe('extends fallbacks', () => {
    it('warns on unknown preset and keeps 1.4.4 behaviour', () => {
        const user = { a: { light: '#ffffff', dark: '#000000' } };
        writeConfig({ extends: 'nope', colors: user });
        expect(init().colors).toEqual(user);
        expect((console.log as any).mock.calls.flat().join('\n')).toContain('Unknown preset "nope"');
        expect((console.log as any).mock.calls.flat().join('\n')).toContain('Available presets: anubis, shadcn.');
    });

    it('unknown preset without colors falls back to default colours', () => {
        writeConfig({ extends: '../x' });
        expect(init().colors).toEqual(defaultColors);
    });

    it('without extends, user colors replace the defaults entirely', () => {
        const user = { a: { light: '#ffffff', dark: '#000000' } };
        writeConfig({ colors: user });
        expect(init().colors).toEqual(user);
    });

    it('without any user config, defaults are used', () => {
        expect(init().colors).toEqual(defaultColors);
    });
});

describe('packages force fragments', () => {
    it('reads the array form', () => {
        writeFragment('pkg', JSON.stringify(['bg-primary', 'text-card']));
        writeConfig({ packages: ['pkg'] });
        expect(init().force).toEqual(['bg-primary', 'text-card']);
    });

    it('reads the object form', () => {
        writeFragment('pkg', JSON.stringify({ force: ['bg-primary'] }));
        writeConfig({ packages: ['pkg'] });
        expect(init().force).toEqual(['bg-primary']);
    });

    it('adds on top of the app force and dedupes', () => {
        writeFragment('a', JSON.stringify(['x', 'y']));
        writeFragment('b', JSON.stringify({ force: ['y', 'z'] }));
        writeConfig({ force: ['x', 'w'], packages: ['a', 'b'] });
        expect(init().force).toEqual(['x', 'w', 'y', 'z']);
    });

    it('warns and skips a missing package', () => {
        writeConfig({ force: ['x'], packages: ['ghost'] });
        expect(init().force).toEqual(['x']);
        expect((console.log as any).mock.calls.flat().join('\n')).toContain('"ghost"');
    });

    it('warns and skips a package without file', () => {
        fs.mkdirSync(path.join(root, 'node_modules', 'empty'), { recursive: true });
        writeConfig({ packages: ['empty'] });
        expect(init().force).toEqual([]);
    });

    it('warns and skips bad JSON', () => {
        writeFragment('bad', '{ not json');
        writeFragment('ok', JSON.stringify(['k']));
        writeConfig({ packages: ['bad', 'ok'] });
        expect(init().force).toEqual(['k']);
        expect((console.log as any).mock.calls.flat().join('\n')).toContain('invalid anubis.force.json');
    });

    it('does not leak between inits', () => {
        writeFragment('pkg', JSON.stringify(['a']));
        writeConfig({ packages: ['pkg'] });
        init();
        writeConfig({});
        expect(init().force).toEqual([]);
    });
});
