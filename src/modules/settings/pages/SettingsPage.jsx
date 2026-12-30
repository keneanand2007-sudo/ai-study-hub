import { useState } from 'react'
import { User, Palette, Database, Info } from 'lucide-react'
import FocusModeWrapper from '../../../shared/components/FocusModeWrapper.jsx'
import AccountTab from '../components/AccountTab.jsx'
import AppearanceTab from '../components/AppearanceTab.jsx'
import DataTab from '../components/DataTab.jsx'
import AboutTab from '../components/AboutTab.jsx'

var TABS = [
  { id: 'account', label: 'Account', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'data', label: 'Data', icon: Database },
  { id: 'about', label: 'About', icon: Info },
]

function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account')

  return (
    <FocusModeWrapper>
      <div style={{ padding: 'var(--space-8)', maxWidth: '700px' }}>
        <h2 style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', fontSize: '18px', marginBottom: 'var(--space-6)' }}>
          SETTINGS
        </h2>

        <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)', borderBottom: '1px solid var(--color-border)', flexWrap: 'wrap' }}>
          {TABS.map(function (tab) {
            var Icon = tab.icon
            var active = activeTab === tab.id
            return (
              <div
                key={tab.id}
                onClick={function () { setActiveTab(tab.id) }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                  padding: 'var(--space-3) var(--space-4)', cursor: 'pointer', fontSize: '13px',
                  color: active ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  borderBottom: active ? '2px solid var(--color-primary)' : '2px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                <Icon size={15} />
                {tab.label}
              </div>
            )
          })}
        </div>

        {activeTab === 'account' && <AccountTab />}
        {activeTab === 'appearance' && <AppearanceTab />}
        {activeTab === 'data' && <DataTab />}
        {activeTab === 'about' && <AboutTab />}
      </div>
    </FocusModeWrapper>
  )
}

export default SettingsPage
