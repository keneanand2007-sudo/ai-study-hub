import { useState } from 'react'
import Card from '../../../shared/components/Card.jsx'
import Button from '../../../shared/components/Button.jsx'
import { useAuthStore } from '../../auth/store/authStore.js'

function AccountTab() {
  const currentUser = useAuthStore(function (state) { return state.currentUser })
  const [name] = useState(currentUser ? currentUser.name : '')

  var initials = name ? name.split(' ').map(function (p) { return p[0] }).join('').toUpperCase().slice(0, 2) : 'U'

  return (
    <div>
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
          <div
            style={{
              width: '56px', height: '56px', borderRadius: '50%',
              background: 'rgba(0, 229, 255, 0.1)', border: '1px solid var(--color-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-mono)', fontSize: '20px', color: 'var(--color-primary)',
            }}
          >
            {initials}
          </div>
          <div>
            <p style={{ color: 'var(--color-text-primary)', fontSize: '16px', margin: 0, marginBottom: 'var(--space-1)' }}>
              {currentUser ? currentUser.name : 'Guest'}
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', margin: 0 }}>
              {currentUser ? currentUser.email : ''}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          Danger Zone
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', marginBottom: 'var(--space-4)' }}>
          Deleting your account will permanently remove all your notes, targets, and calendar history.
        </p>
        <Button variant="danger" onClick={function () { alert('Account deletion requires backend integration. Coming soon.') }}>
          Delete Account
        </Button>
      </Card>
    </div>
  )
}

export default AccountTab
