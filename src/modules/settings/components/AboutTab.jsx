import { useState } from 'react'
import Card from '../../../shared/components/Card.jsx'

var SHORTCUTS = [
  { keys: 'Ctrl + K', action: 'Open command palette' },
  { keys: 'Esc', action: 'Close modal / command palette' },
  { keys: 'Enter', action: 'Confirm input / add item' },
]

function AboutTab() {
  return (
    <div>
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)', fontSize: '16px', marginBottom: 'var(--space-2)' }}>
          AI STUDY HUB
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', margin: 0 }}>
          Version 1.0.0 — A Personal Academic Operating System
        </p>
      </Card>

      <Card>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          Keyboard Shortcuts
        </h3>
        {SHORTCUTS.map(function (item) {
          return (
            <div key={item.keys} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-2) 0', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>{item.action}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-primary)', border: '1px solid var(--color-border)', padding: '2px 8px', borderRadius: 'var(--radius-sm)' }}>
                {item.keys}
              </span>
            </div>
          )
        })}
      </Card>
    </div>
  )
}

export default AboutTab
