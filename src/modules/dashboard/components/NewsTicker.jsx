import { useState, useEffect } from 'react'
import { Radio, RefreshCw } from 'lucide-react'

function NewsTicker() {
  const [headlines, setHeadlines] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(function () {
    var isMounted = true
    setLoading(true)

    fetch('https://hacker-news.firebaseio.com/v0/topstories.json')
      .then(function (res) { return res.json() })
      .then(function (ids) {
        var shuffled = ids.slice(0, 30).sort(function () { return Math.random() - 0.5 })
        var topIds = shuffled.slice(0, 8)
        var promises = topIds.map(function (id) {
          return fetch('https://hacker-news.firebaseio.com/v0/item/' + id + '.json').then(function (r) { return r.json() })
        })
        return Promise.all(promises)
      })
      .then(function (items) {
        if (!isMounted) return
        var titles = items.filter(function (item) { return item && item.title }).map(function (item) { return item.title })
        setHeadlines(titles)
        setLoading(false)
      })
      .catch(function () {
        if (isMounted) setLoading(false)
      })

    return function () { isMounted = false }
  }, [refreshKey])

  function handleRefresh() {
    setRefreshKey(function (k) { return k + 1 })
  }

  if (loading) {
    return (
      <div style={{ padding: 'var(--space-3) var(--space-4)', marginBottom: 'var(--space-8)', color: 'var(--color-text-secondary)', fontSize: '12px' }}>
        Loading tech news...
      </div>
    )
  }

  if (headlines.length === 0) return null

  var tickerText = headlines.join('     •     ')

  return (
    <div
      style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
        background: 'rgba(13, 15, 24, 0.7)', border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)', padding: 'var(--space-3) var(--space-4)',
        marginBottom: 'var(--space-8)', overflow: 'hidden', width: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexShrink: 0, color: 'var(--color-danger)', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
        <Radio size={14} />
        TECH NEWS
      </div>
      <div style={{ flex: 1, minWidth: 0, overflow: 'hidden', whiteSpace: 'nowrap', position: 'relative' }}>
        <div
          key={refreshKey}
          style={{
            display: 'inline-block',
            fontSize: '13px',
            color: 'var(--color-text-secondary)',
            animation: 'ash-ticker-scroll 40s linear infinite',
          }}
        >
          {tickerText}
        </div>
      </div>
      <RefreshCw
        size={14}
        color="var(--color-text-secondary)"
        style={{ cursor: 'pointer', flexShrink: 0 }}
        onClick={handleRefresh}
      />
      <style>{'@keyframes ash-ticker-scroll { 0% { transform: translateX(0%); } 100% { transform: translateX(-100%); } }'}</style>
    </div>
  )
}

export default NewsTicker
