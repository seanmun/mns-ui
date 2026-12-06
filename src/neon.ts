// Neon — the web's design (official Dec 5 2026). A screen's key word or
// number is a glass sign (<Tube>): lit at night (dark theme), color in
// the glass by day (light theme, "daylight glass"). One way out, no
// setting to find: a phone set to Increase Contrast gets the plain look
// in both themes. Each app root carries the class mns-neon when NEON;
// all styling is scoped to it in neon.css. Rules: the UX constitution.
export const NEON = !(typeof window !== 'undefined' && window.matchMedia?.('(prefers-contrast: more)').matches)

if (NEON && typeof document !== 'undefined') {
  // The tube face.
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css2?family=Tilt+Neon&display=swap'
  document.head.appendChild(link)

  // Daylight glass: <html> carries .neon-day whenever the resolved theme
  // is light; neon.css does the rest.
  const root = document.documentElement
  const dark = window.matchMedia('(prefers-color-scheme: dark)')
  const sync = () => {
    const t = root.getAttribute('data-theme')
    root.classList.toggle('neon-day', t ? t === 'light' : !dark.matches)
  }
  sync()
  dark.addEventListener('change', sync)
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] })
}
