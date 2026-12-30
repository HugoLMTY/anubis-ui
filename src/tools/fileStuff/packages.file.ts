import fs from 'fs';
import path from 'path';
import { log } from '@tools/logger';

/** Read the class names declared by one package, [] (with a warning) on any problem */
const readPackageForce = (root: string, name: string): string[] => {
    if (typeof name !== 'string' || !name) {
        log(`Invalid package name in "packages": ${JSON.stringify(name)}`);
        return [];
    }
    const pkgDir = path.join(root, 'node_modules', name);
    if (!fs.existsSync(pkgDir)) {
        log(`Package "${name}" not found in node_modules, skipping.`);
        return [];
    }
    const file = path.join(pkgDir, 'anubis.force.json');
    if (!fs.existsSync(file)) {
        log(`Package "${name}" has no anubis.force.json, skipping.`);
        return [];
    }
    try {
        const json = JSON.parse(fs.readFileSync(file, { encoding: 'utf-8' }));
        const list = Array.isArray(json) ? json : json?.force;
        if (!Array.isArray(list)) {
            log(`Package "${name}": anubis.force.json must be an array or { "force": [...] }, skipping.`);
            return [];
        }
        return list.filter((c: unknown): c is string => typeof c === 'string' && c.length > 0);
    } catch (e) {
        log(`Package "${name}": invalid anubis.force.json (${(e as Error).message}), skipping.`);
        return [];
    }
};

/** Deduplicated classes forced by all the given packages */
const readPackagesForce = (root: string, packages: unknown): string[] => {
    if (packages === undefined || packages === null) { return []; }
    if (!Array.isArray(packages)) {
        log('"packages" must be an array of package names, ignoring.');
        return [];
    }
    const all = packages.flatMap((name) => readPackageForce(root, name));
    return Array.from(new Set(all));
};

export { readPackageForce, readPackagesForce };
