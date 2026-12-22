import { createApp } from 'vue'
import '@fontsource-variable/sora'
import '@fontsource-variable/ibm-plex-sans'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './css/_anubis.scss'
import './css/page.scss'
import './css/ground.scss'
import './css/themes.scss'
import Page from './Page.vue'
import { installVariables } from './engine'

installVariables()
createApp(Page).mount('#app')
