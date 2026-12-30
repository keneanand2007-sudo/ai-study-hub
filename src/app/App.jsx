import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes.jsx'
import { useSettingsStore, ACCENT_COLORS } from '../modules/settings/store/settingsStore.js'

function App() {
  const theme = useSettingsStore(function (state) { return state.theme })
  const accentColor = useSettingsStore(function (state) { return state.accentColor })
  const reduceMotion = useSettingsStore(function (state) { return state.reduceMotion })

  useEffect(function () {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(function () {
    var accent = ACCENT_COLORS.find(function (a) { return a.id === accentColor })
    if (accent) {
      document.documentElement.style.setProperty('--color-primary', accent.value)
    }
  }, [accentColor])

  useEffect(function () {
    if (reduceMotion) {
      document.documentElement.style.setProperty('--motion-fast', '0ms')
      document.documentElement.style.setProperty('--motion-normal', '0ms')
      document.documentElement.style.setProperty('--motion-slow', '0ms')
    } else {
      document.documentElement.style.setProperty('--motion-fast', '120ms')
      document.documentElement.style.setProperty('--motion-normal', '200ms')
      document.documentElement.style.setProperty('--motion-slow', '320ms')
    }
  }, [reduceMotion])

  return (
    <>
      <div className="hud-grid-bg" />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <RouterProvider router={router} />
      </div>
    </>
  )
}

export default App
