import FocusModeWrapper from '../../../shared/components/FocusModeWrapper.jsx'
import ClockWidget from '../../../modules/widgets/Clock/ClockWidget.jsx'
import RecentNotesWidget from '../../../modules/widgets/RecentNotes/RecentNotesWidget.jsx'
import TodayTargetsWidget from '../../../modules/widgets/TodayTargets/TodayTargetsWidget.jsx'
import StreakWidget from '../../../modules/widgets/RecentNotes/StreakWidget.jsx'
import GreetingHeader from '../components/GreetingHeader.jsx'
import QuickActions from '../components/QuickActions.jsx'
import NewsTicker from '../components/NewsTicker.jsx'
import WeeklyProgressChart from '../components/WeeklyProgressChart.jsx'

function DashboardPage() {
  return (
    <FocusModeWrapper>
      <div style={{ padding: 'var(--space-8)' }}>
        <GreetingHeader />
        <NewsTicker />
        <QuickActions />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
          <ClockWidget />
          <TodayTargetsWidget />
          <StreakWidget />
          <RecentNotesWidget />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
          <WeeklyProgressChart />
        </div>
      </div>
    </FocusModeWrapper>
  )
}

export default DashboardPage
