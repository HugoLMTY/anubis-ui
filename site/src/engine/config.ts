import colors from '../../../src/config/colors.config.json'
import states from '../../../src/config/states.config.json'
import utilities from '../../../src/config/utilities.config.json'

/** The default configuration of Anubis: what an app has right after the install. */
export const config = { colors, states, utilities, force: [] as string[] }
