import fs from 'fs';
import path from 'path';
import { log } from '@tools/logger';

/** Project root, defaults to process.cwd() at call time. Injectable for tests. */
let projectRootOverride: string | null = null;
const setProjectRoot = (root: string | null) => { projectRootOverride = root; };
const getProjectRoot = (): string => projectRootOverride ?? process.cwd();

let userConfig = null;

const readUserConfigFile = () => {
    userConfig = null;
    const userConfigPath = path.join(getProjectRoot(), 'anubis.config.json');
    const userConfigExists = fs.existsSync(userConfigPath);

    if (!userConfigExists) {
        log('No user config file found, using default configuration.');
        log('---')
        return;
    }

    const config = fs.readFileSync(userConfigPath, { encoding: 'utf-8' });
    userConfig = JSON.parse(config);

    return userConfig;
};

/** Print a warning if the config file has unknow keys */
const checkUserConfigFile = (configFile: string[]): void => {
    if (!userConfig) {
        return;
    }

    // todo - also check values
    const userConfigKeys = Object.keys(userConfig);

    const unknownKeys = userConfigKeys?.filter(
        key => !configFile.includes(key) && key !== 'force' && key !== 'extends' && key !== 'packages'
    );
    if (!unknownKeys?.length) {
        return;
    }

    log(`${unknownKeys?.length} unknown config keys found in user config file`);
    for (const key of unknownKeys) {
        log(`- ${key}`);
    }
};

export { userConfig, setProjectRoot, getProjectRoot, readUserConfigFile, checkUserConfigFile };
