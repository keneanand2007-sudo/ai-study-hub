import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useCalendarStore } from '../../calendar/store/calendarStore.js'
import WidgetContainer from '../../widgets/WidgetContainer.jsx'

function pad(n) {
  return String(n).padStart(2, '0')
}

function getLast7DaysData(getCompletionForDate) {
  var data = []
  var dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  for (var i = 6; i >= 0; i--) {
    var d = new Date()
    d.setDate(d.getDate() - i)
    var key = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
    var ratio = getCompletionForDate(key)
    data.push({
      day: dayLabels[d.getDay()],
      percent: ratio === null ? 0 : Math.round(ratio * 100),
    })
  }
  return data
}

function WeeklyProgressChart() {
  const getCompletionForDate = useCalendarStore(function (state) { return state.getCompletionForDate })
  var data = getLast7DaysData(getCompletionForDate)

  return (
    <WidgetContainer title="Weekly Progress">
      <div style={{ width: '100%', height: '180px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="day" tick={{ fill: 'var(--color-text-secondary)', fontSize: 11 }} axisLine={{ stroke: 'var(--color-border)' }} tickLine={false} />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '6px', fontSize: '12px' }}
              labelStyle={{ color: 'var(--color-text-primary)' }}
              formatter={function (value) { return [value + '%', 'Completed'] }}
            />
            <Bar dataKey="percent" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </WidgetContainer>
  )
}

export default WeeklyProgressChart
