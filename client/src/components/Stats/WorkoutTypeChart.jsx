import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4']

function WorkoutTypeChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-secondary rounded-lg p-6 border border-gray-800 h-[400px] flex items-center justify-center">
        <p className="text-gray-400">No workouts recorded</p>
      </div>
    )
  }

  const totalWorkouts = data.reduce((sum, entry) => sum + entry.count, 0)

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180)
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180)

    if (percent < 0.05) return null // Don't show label for slices < 5%

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        style={{ fontSize: '12px', fontWeight: 'bold' }}
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    )
  }

  const renderCenterText = ({ cx, cy }) => {
    return (
      <g>
        <text
          x={cx}
          y={cy - 10}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fontSize: '32px', fontWeight: 'bold', fill: '#ffffff' }}
        >
          {totalWorkouts}
        </text>
        <text
          x={cx}
          y={cy + 15}
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fontSize: '14px', fill: '#9ca3af' }}
        >
          Total Workouts
        </text>
      </g>
    )
  }

  const renderLegend = (props) => {
    const { payload } = props
    return (
      <ul className="flex flex-wrap justify-center gap-4 mt-4">
        {payload.map((entry, index) => (
          <li key={`legend-${index}`} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-300">{entry.value}</span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="bg-secondary rounded-lg p-6 border border-gray-800">
      <h3 className="text-lg font-semibold mb-4 text-gray-300">Workout Type Breakdown</h3>
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius="60%"
            outerRadius="80%"
            paddingAngle={2}
            dataKey="count"
            label={renderCustomLabel}
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e293b',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#ffffff'
            }}
            formatter={(value, name) => [`${value} workouts`, name]}
          />
          <Legend content={renderLegend} />
          {renderCenterText({ cx: 200, cy: 157.5 })}
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default WorkoutTypeChart
