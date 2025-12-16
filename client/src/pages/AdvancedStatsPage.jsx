import { useState, useEffect } from 'react'
import TimeFilter from '../components/Stats/TimeFilter'
import CaloriesSummary from '../components/Stats/CaloriesSummary'
import WorkoutFrequencyChart from '../components/Stats/WorkoutFrequencyChart'
import RoundsChart from '../components/Stats/RoundsChart'
import DurationChart from '../components/Stats/DurationChart'
import WorkoutTypeChart from '../components/Stats/WorkoutTypeChart'
import {
  filterWorkoutsByPeriod,
  aggregateWorkoutFrequency,
  aggregateRounds,
  aggregateDuration,
  getWorkoutTypeBreakdown,
  getTotalCalories
} from '../utils/statsCalculations'

function AdvancedStatsPage() {
  const [workouts, setWorkouts] = useState([])
  const [profile, setProfile] = useState(null)
  const [selectedPeriod, setSelectedPeriod] = useState('M')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [workoutsRes, profileRes] = await Promise.all([
        fetch('/api/workouts'),
        fetch('/api/profile')
      ])

      if (workoutsRes.ok) {
        const workoutsData = await workoutsRes.json()
        setWorkouts(workoutsData)
      }

      if (profileRes.ok) {
        const profileData = await profileRes.json()
        setProfile(profileData)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter workouts by selected period
  const filteredWorkouts = filterWorkoutsByPeriod(workouts, selectedPeriod)

  // Aggregate data for each chart
  const frequencyData = aggregateWorkoutFrequency(filteredWorkouts, selectedPeriod)
  const roundsData = aggregateRounds(filteredWorkouts, selectedPeriod)
  const durationData = aggregateDuration(filteredWorkouts, selectedPeriod)
  const typeBreakdownData = getWorkoutTypeBreakdown(filteredWorkouts)

  // Calculate total calories
  const userWeight = profile?.weight || 70
  const totalCalories = getTotalCalories(filteredWorkouts, userWeight)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-gray-700 rounded w-48"></div>
          <div className="h-12 bg-gray-700 rounded"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-[400px] bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-100 mb-2">Advanced Stats</h1>
        <p className="text-gray-400">Comprehensive analysis of your boxing workouts</p>
      </div>

      <div className="sticky top-0 z-10 bg-background py-4 -mx-6 px-6">
        <TimeFilter
          selectedPeriod={selectedPeriod}
          onPeriodChange={setSelectedPeriod}
        />
      </div>

      {filteredWorkouts.length === 0 ? (
        <div className="bg-secondary rounded-lg p-12 border border-gray-800 text-center">
          <p className="text-gray-400 text-lg">No workouts found for this time period</p>
          <p className="text-gray-500 text-sm mt-2">Start tracking your boxing sessions to see statistics</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6">
            <CaloriesSummary calories={totalCalories} loading={false} />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <WorkoutFrequencyChart data={frequencyData} period={selectedPeriod} />
            <RoundsChart data={roundsData} period={selectedPeriod} />
            <DurationChart data={durationData} period={selectedPeriod} />
            <WorkoutTypeChart data={typeBreakdownData} />
          </div>
        </>
      )}
    </div>
  )
}

export default AdvancedStatsPage
