import own from '../../anubis.config.json'
import colors from '../../../src/config/colors.config.json'
import states from '../../../src/config/states.config.json'

/** The default colours and states of Anubis, with the utilities of this page: the default ones, then a few of its own. */
export const config = { colors, states, utilities: own.utilities, force: [] as string[] }
