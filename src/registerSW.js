export function registerSW() {
  // dev would cache files you are editing
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => console.log('SW scope:', reg.scope))
      .catch((err) => console.error('SW failed:', err))
  })
}