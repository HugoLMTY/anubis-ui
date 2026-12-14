import { IEnvConfig } from '@interfaces/config.interface';
import { readUserConfigFile, checkUserConfigFile, userConfig, getProjectRoot } from '@tools/fileStuff/config.file';
import { resolveExtendedColors } from '@tools/fileStuff/extends.file';
import { readPackagesForce } from '@tools/fileStuff/packages.file';
import { log } from '@tools/logger';
import { validateColors } from '@validation/color.validation';
import fs from 'fs';
import path from 'path';

/** Resolved at runtime: dist/config when built (npm package), so default configs are available after install */
const anubisConfigFolder = path.join(__dirname, '..', 'config');
const anubisConfigFiles = [
  'global',
  'utilities',
  'files',
  'colors',
  'states',
  'force',
]

const config = {
  global: {},
  utilities: [],

  force: [],

  files: { targets: [], ignore: [] },
  colors: {},
  states: [],
} as IEnvConfig

const init = () => {
  readUserConfigFile()
  checkUserConfigFile(anubisConfigFiles)

  for (const file of anubisConfigFiles) {
    let configToUse = null

    const extendedColors = file === 'colors' ? resolveExtendedColors(userConfig) : null

    if (extendedColors) {
      log(`colors extended from preset "${userConfig.extends}".`)
      configToUse = extendedColors
    } else if (userConfig && userConfig[file]) {
      log(`${file} config found, overriding default.`)
      configToUse = userConfig[file]
    } else {
      const filePath = path.join(anubisConfigFolder, `${file}.config.json`)
      const fileExists = fs.existsSync(filePath)
      if (!fileExists) { continue }

      const configContent = fs.readFileSync(filePath, { encoding: 'utf-8' })
      if (!configContent) { continue }

      configToUse = JSON.parse(configContent)
    }

    config[file as keyof typeof config] = configToUse

    switch (file) {
      case 'colors':
        validateColors(config.colors)
        break

      case 'force':
        const forceClasses = userConfig?.['force']
        if (forceClasses?.length) {
          log(`Forcing the creation of ${forceClasses?.length} classes`)
        }

        const packageClasses = readPackagesForce(getProjectRoot(), userConfig?.['packages'])
        if (packageClasses.length) {
          log(`Forcing the creation of ${packageClasses.length} classes from packages`)
          config.force = Array.from(new Set([...(config.force ?? []), ...packageClasses]))
        }
        break
    }
  }

  return config
}

export {
  init,
  config
}