import fs from 'fs';
import path from 'path';
import { log } from '@tools/logger';

/** dist/config/presets when built (copied by scripts/copy-config.js) */
const defaultPresetsDir = path.join(__dirname, '..', '..', 'config', 'presets');

/** Load the colours of a preset, or null (with a warning) if unknown / unreadable */
const loadColorPreset = (name: string, presetsDir: string = defaultPresetsDir): Record<string, any> | null => {
    if (typeof name !== 'string' || !/^[\w-]+$/.test(name)) {
        log(`Unknown preset "${name}" in "extends", ignoring.`);
        return null;
    }
    const filePath = path.join(presetsDir, `${name}.colors.json`);
    if (!fs.existsSync(filePath)) {
        log(`Unknown preset "${name}" in "extends", ignoring.`);
        return null;
    }
    try {
        return JSON.parse(fs.readFileSync(filePath, { encoding: 'utf-8' }));
    } catch (e) {
        log(`Could not read preset "${name}": ${(e as Error).message}`);
        return null;
    }
};

/** Preset colours, then user entries merged per key on top; a null user value removes the key */
const mergeColors = (preset: Record<string, any>, userColors?: Record<string, any> | null): Record<string, any> => {
    const merged: Record<string, any> = { ...preset };
    for (const [key, value] of Object.entries(userColors ?? {})) {
        if (value === null) {
            delete merged[key];
        } else {
            merged[key] = value;
        }
    }
    return merged;
};

/**
 * Resolve the colours to use from the user config.
 * Returns null when `extends` is absent or unknown (caller falls back to legacy behaviour).
 */
const resolveExtendedColors = (userConfig: any, presetsDir?: string): Record<string, any> | null => {
    if (!userConfig || userConfig.extends === undefined || userConfig.extends === null) {
        return null;
    }
    const preset = loadColorPreset(userConfig.extends, presetsDir);
    if (!preset) {
        return null;
    }
    return mergeColors(preset, userConfig.colors);
};

export { loadColorPreset, mergeColors, resolveExtendedColors };
