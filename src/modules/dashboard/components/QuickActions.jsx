import { useNavigate } from 'react-router-dom'
import { Upload, Target, Link2 } from 'lucide-react'

function QuickActions() {
  const navigate = useNavigate()

  var actions = [
    { icon: Upload, label: 'Upload Note', path: '/notes' },
    { icon: Target, label: 'Add Target', path: '/targets' },
    { icon: Link2, label: 'Add Shortcut', path: '/shortcuts' },
  ]

  return (
    <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-8)', flexWrap: 'wrap' }}>
      {actions.map(function (action) {
        var Icon = action.icon
        return (
          <div
            key={action.label}
            onClick={function () { navigate(action.path) }}
            style={{
              display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
              padding: 'var(--space-3) var(--space-5)', borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)', cursor: 'pointer', fontSize: '13px',
              color: 'var(--color-text-primary)', transition: 'all var(--motion-fast) ease',
            }}
            onMouseEnter={function (e) {
              e.currentTarget.style.borderColor = 'var(--color-primary)'
              e.currentTarget.style.boxShadow = '0 0 10px var(--color-primary-glow)'
            }}
            onMouseLeave={function (e) {
              e.currentTarget.style.borderColor = 'var(--color-border)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <Icon size={16} color="var(--color-primary)" />
            {action.label}
          </div>
        )
      })}
    </div>
  )
}

export default QuickActions
