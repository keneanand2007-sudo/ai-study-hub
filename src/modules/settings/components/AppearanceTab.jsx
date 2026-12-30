import { Sun, Moon } from 'lucide-react'
import Card from '../../../shared/components/Card.jsx'
import { useSettingsStore, ACCENT_COLORS } from '../store/settingsStore.js'

function AppearanceTab() {
  const theme = useSettingsStore(function (state) { return state.theme })
  const setTheme = useSettingsStore(function (state) { return state.setTheme })
  const accentColor = useSettingsStore(function (state) { return state.accentColor })
  const setAccentColor = useSettingsStore(function (state) { return state.setAccentColor })
  const reduceMotion = useSettingsStore(function (state) { return state.reduceMotion })
  const setReduceMotion = useSettingsStore(function (state) { return state.setReduceMotion })

  return (
    <div>
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          Theme
        </h3>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <div
            onClick={function () { setTheme('dark') }}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)',
              padding: 'var(--space-5)', borderRadius: 'var(--radius-md)', cursor: 'pointer',
              border: theme === 'dark' ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
              boxShadow: theme === 'dark' ? '0 0 12px var(--color-primary-glow)' : 'none',
              color: theme === 'dark' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            }}
          >
            <Moon size={22} />
            <span style={{ fontSize: '13px' }}>Dark (HUD)</span>
          </div>
          <div
            onClick={function () { setTheme('light') }}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)',
              padding: 'var(--space-5)', borderRadius: 'var(--radius-md)', cursor: 'pointer',
              border: theme === 'light' ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
              boxShadow: theme === 'light' ? '0 0 12px var(--color-primary-glow)' : 'none',
              color: theme === 'light' ? 'var(--color-primary)' : 'var(--color-text-secondary)',
            }}
          >
            <Sun size={22} />
            <span style={{ fontSize: '13px' }}>Light</span>
          </div>
        </div>
      </Card>

      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          Accent Color
        </h3>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {ACCENT_COLORS.map(function (accent) {
            var active = accentColor === accent.id
            return (
              <div
                key={accent.id}
                onClick={function () { setAccentColor(accent.id) }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: '36px', height: '36px', borderRadius: '50%', background: accent.value,
                    border: active ? '2px solid var(--color-text-primary)' : '2px solid transparent',
                    boxShadow: active ? '0 0 10px ' + accent.value : 'none',
                  }}
                />
                <span style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{accent.label}</span>
              </div>
            )
          })}
        </div>
      </Card>

      <Card>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          Accessibility
        </h3>
        <div
          onClick={function () { setReduceMotion(!reduceMotion) }}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
        >
          <div>
            <p style={{ color: 'var(--color-text-primary)', fontSize: '14px', margin: 0 }}>Reduce Motion</p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '12px', margin: 0 }}>Disables glow transitions and animations</p>
          </div>
          <div
            style={{
              width: '40px', height: '22px', borderRadius: 'var(--radius-pill)', position: 'relative',
              background: reduceMotion ? 'var(--color-primary)' : 'var(--color-border)', transition: 'background 0.2s ease',
            }}
          >
            <div
              style={{
                width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px',
                left: reduceMotion ? '20px' : '2px', transition: 'left 0.2s ease',
              }}
            />
          </div>
        </div>
      </Card>
    </div>
  )
}

export default AppearanceTab
