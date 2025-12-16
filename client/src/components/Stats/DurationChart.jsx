import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatDateLabel } from '../../utils/statsCalculations'

function DurationChart({ data, period }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-secondary rounded-lg p-6 border border-gray-800 h-[300px] flex items-center justify-center">
        <p className="text-gray-400">No workouts in this period</p>
      </div>
    )
  }

  return (
    <div className="bg-secondary rounded-lg p-6 border border-gray-800">
      <h3 className="text-lg font-semibold mb-4 text-gray-300">Workout Duration</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 30 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="date"
            tickFormatter={(value) => formatDateLabel(value, period)}
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#9ca3af"
            style={{ fontSize: '12px' }}
            allowDecimals={false}
            label={{ value: 'Minutes', angle: -90, position: 'insideLeft', style: { fill: '#9ca3af' } }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#ffffff'
            }}
            labelFormatter={(value) => formatDateLabel(value, period)}
            formatter={(value) => [`${value} minutes`, 'Duration']}
          />
          <Bar
            dataKey="minutes"
            fill="url(#colorGradient)"
            radius={[8, 8, 0, 0]}
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.6} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default DurationChart
