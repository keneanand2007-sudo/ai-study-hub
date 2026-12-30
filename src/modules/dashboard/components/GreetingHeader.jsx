import { useAuthStore } from '../../auth/store/authStore.js'

function getGreeting() {
  var hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

function getFormattedDate() {
  var d = new Date()
  return d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function GreetingHeader() {
  const currentUser = useAuthStore(function (state) { return state.currentUser })
  var name = currentUser ? currentUser.name : 'Commander'

  return (
    <div style={{ marginBottom: 'var(--space-8)' }}>
      <h1 style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', fontSize: '24px', margin: 0, marginBottom: 'var(--space-2)' }}>
        {getGreeting()}, {name} 👋
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '13px', margin: 0 }}>
        {getFormattedDate()}
      </p>
    </div>
  )
}

export default GreetingHeader
