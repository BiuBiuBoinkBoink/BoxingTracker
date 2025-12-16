import { useState, useEffect } from 'react'
import axios from 'axios'
import { TrendingUp, Target, Clock, Calendar } from 'lucide-react'

function StatsPage() {
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWorkouts()
  }, [])

  const fetchWorkouts = async () => {
    try {
      const response = await axios.get('/api/workouts')
      setWorkouts(response.data)
    } catch (error) {
      console.error('Failed to fetch workouts:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = () => {
    if (workouts.length === 0) return null

    const totalWorkouts = workouts.length
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0)
    const totalRounds = workouts.reduce((sum, w) => sum + w.rounds, 0)
    const avgDuration = Math.round(totalDuration / totalWorkouts)

    const lastWeek = new Date()
    lastWeek.setDate(lastWeek.getDate() - 7)
    const workoutsThisWeek = workouts.filter(
      (w) => new Date(w.date) >= lastWeek
    ).length

    return {
      totalWorkouts,
      totalDuration,
      totalRounds,
      avgDuration,
      workoutsThisWeek,
    }
  }

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400">Loading stats...</div>
      </div>
    )
  }

  const stats = calculateStats()

  if (!stats) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-400 mb-2">No data yet</h2>
        <p className="text-gray-500">Complete some workouts to see your stats</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Your Stats</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          icon={<Target className="text-primary" size={32} />}
          label="Total Workouts"
          value={stats.totalWorkouts}
        />
        <StatCard
          icon={<Clock className="text-primary" size={32} />}
          label="Total Training Time"
          value={formatDuration(stats.totalDuration)}
        />
        <StatCard
          icon={<TrendingUp className="text-primary" size={32} />}
          label="Total Rounds"
          value={stats.totalRounds}
        />
        <StatCard
          icon={<Calendar className="text-primary" size={32} />}
          label="This Week"
          value={`${stats.workoutsThisWeek} workouts`}
        />
        <StatCard
          icon={<Clock className="text-primary" size={32} />}
          label="Avg. Workout"
          value={formatDuration(stats.avgDuration)}
        />
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-secondary rounded-lg p-6 border border-gray-800">
      <div className="flex items-start justify-between mb-3">
        {icon}
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-sm text-gray-400">{label}</div>
    </div>
  )
}

export default StatsPage
