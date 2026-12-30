import { useState, useEffect } from 'react'
import { Download, Trash2 } from 'lucide-react'
import Card from '../../../shared/components/Card.jsx'
import Button from '../../../shared/components/Button.jsx'
import { getLocalStorageStats, formatBytes } from '../../../shared/utils/storageStats.js'

function DataTab() {
  const [stats, setStats] = useState({ totalBytes: 0, keyCount: 0 })

  useEffect(function () {
    setStats(getLocalStorageStats())
  }, [])

  function handleExport() {
    var data = {}
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i)
      data[key] = localStorage.getItem(key)
    }
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    var url = URL.createObjectURL(blob)
    var a = document.createElement('a')
    a.href = url
    a.download = 'ai-study-hub-backup-' + Date.now() + '.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleClearAll() {
    var confirmed = window.confirm('This will permanently delete ALL your data (notes, targets, calendar, shortcuts). This cannot be undone. Continue?')
    if (confirmed) {
      localStorage.clear()
      window.location.reload()
    }
  }

  return (
    <div>
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          Storage Usage
        </h3>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '24px', color: 'var(--color-primary)', margin: 0 }}>
          {formatBytes(stats.totalBytes)}
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '12px', marginTop: 'var(--space-1)' }}>
          across {stats.keyCount} stored entries (excludes PDF files stored separately)
        </p>
      </Card>

      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
          Backup
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', marginBottom: 'var(--space-4)' }}>
          Export a JSON backup of your targets, calendar, shortcuts, and notes metadata.
        </p>
        <Button variant="outline" onClick={handleExport}>
          <Download size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Export Data
        </Button>
      </Card>

      <Card>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-danger)', marginBottom: 'var(--space-4)' }}>
          Danger Zone
        </h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', marginBottom: 'var(--space-4)' }}>
          Permanently erase all locally stored data and reset the app.
        </p>
        <Button variant="danger" onClick={handleClearAll}>
          <Trash2 size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Clear All Data
        </Button>
      </Card>
    </div>
  )
}

export default DataTab
