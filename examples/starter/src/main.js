import './css/_anubis.scss' // written by the plugin when Vite starts
import './layout.css'

const button = document.querySelector('#theme')

// A theme is one class on body: every generated utility reads a CSS variable.
button.addEventListener('click', () => {
  const dark = document.body.classList.toggle('body--dark')
  document.body.classList.toggle('body--light', !dark)
  button.textContent = dark ? 'Switch to light' : 'Switch to dark'
})
