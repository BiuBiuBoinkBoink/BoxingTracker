import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Flame, ChevronRight, Info } from 'lucide-react'
import Calendar from '../components/Progress/Calendar'

function EnhancedProgressPage() {
  const navigate = useNavigate()
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedWorkout, setSelectedWorkout] = useState(null)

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

  const calculateStreak = () => {
    if (workouts.length === 0) return 0

    const sortedWorkouts = [...workouts].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    )

    let streak = 0
    let currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0)

    for (const workout of sortedWorkouts) {
      const workoutDate = new Date(workout.date)
      workoutDate.setHours(0, 0, 0, 0)

      const diffDays = Math.floor((currentDate - workoutDate) / (1000 * 60 * 60 * 24))

      if (diffDays === 0 || (streak > 0 && diffDays === 1)) {
        streak++
        currentDate = workoutDate
      } else if (diffDays > 1) {
        break
      }
    }

    return streak
  }

  const getTotalRounds = () => {
    return workouts.reduce((total, workout) => total + workout.rounds, 0)
  }

  const getWorkoutDates = () => {
    return workouts.map((workout) => {
      const date = new Date(workout.date)
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
        date.getDate()
      ).padStart(2, '0')}`
    })
  }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400">Loading progress...</div>
      </div>
    )
  }

  const streak = calculateStreak()
  const totalRounds = getTotalRounds()
  const workoutDates = getWorkoutDates()
  const recentWorkouts = workouts.slice(0, 5)

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Streak and Total Rounds */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-secondary rounded-lg p-6 border border-gray-800">
          <div className="flex items-center space-x-4">
            <Flame size={48} className="text-orange-500" />
            <div>
              <div className="text-4xl font-bold">{streak}</div>
              <div className="text-gray-400 flex items-center space-x-1">
                <span>week streak</span>
                <Info size={14} className="text-gray-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-secondary rounded-lg p-6 border border-gray-800">
          <div className="flex items-center space-x-4">
            <svg
              className="w-12 h-12 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <div>
              <div className="text-4xl font-bold">{totalRounds}</div>
              <div className="text-gray-400">rounds total</div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <Calendar
        workoutDates={workoutDates}
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
      />

      {/* Stats Links */}
      <div className="space-y-2">
        <button
          onClick={() => navigate('/stats')}
          className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
        >
          <div className="flex items-center space-x-3">
            <svg
              className="w-6 h-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            <span className="text-white font-medium">See more stats</span>
          </div>
          <ChevronRight size={20} className="text-gray-400" />
        </button>

        <button className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors">
          <div className="flex items-center space-x-3">
            <Flame size={24} className="text-orange-500" />
            <span className="text-white font-medium">Your personal bests</span>
          </div>
          <ChevronRight size={20} className="text-gray-400" />
        </button>
      </div>

      {/* Workout Log */}
      <div className="bg-secondary rounded-lg p-6 border border-gray-800">
        <h3 className="text-xl font-bold mb-4">WORKOUT LOG</h3>

        {workouts.length === 0 ? (
          <div className="flex items-center space-x-2 text-gray-400 py-4">
            <Info size={20} />
            <span>Tap a training to see its details</span>
          </div>
        ) : (
          <div className="space-y-3">
            {recentWorkouts.map((workout) => (
              <button
                key={workout.id}
                onClick={() => setSelectedWorkout(workout)}
                className="w-full flex items-center justify-between p-4 border-l-4 border-primary bg-gray-800 hover:bg-gray-700 rounded transition-colors"
              >
                <div className="text-left">
                  <div className="text-white font-medium">
                    {workout.presetName || 'Round Timer'}
                  </div>
                  <div className="text-sm text-gray-400">
                    {workout.rounds} rounds • {formatDuration(workout.duration)}
                  </div>
                </div>
                <div className="text-right text-gray-400 text-sm">
                  {formatDate(workout.date)}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Workout Detail Modal */}
      {selectedWorkout && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedWorkout(null)}
        >
          <div
            className="bg-secondary rounded-lg p-6 max-w-md w-full border border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4">
              {selectedWorkout.presetName || 'Workout Details'}
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Date</span>
                <span className="text-white font-medium">
                  {new Date(selectedWorkout.date).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rounds</span>
                <span className="text-white font-medium">{selectedWorkout.rounds}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Round Time</span>
                <span className="text-white font-medium">
                  {formatDuration(selectedWorkout.roundTime)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rest Time</span>
                <span className="text-white font-medium">
                  {formatDuration(selectedWorkout.restTime)}
                </span>
              </div>
              {selectedWorkout.warmupTime > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Warmup</span>
                  <span className="text-white font-medium">
                    {formatDuration(selectedWorkout.warmupTime)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-400">Total Duration</span>
                <span className="text-white font-medium">
                  {formatDuration(selectedWorkout.duration)}
                </span>
              </div>
              {selectedWorkout.notes && (
                <div className="pt-3 border-t border-gray-700">
                  <div className="text-gray-400 mb-2">Notes</div>
                  <div className="text-white">{selectedWorkout.notes}</div>
                </div>
              )}
            </div>
            <button
              onClick={() => setSelectedWorkout(null)}
              className="w-full mt-6 bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default EnhancedProgressPage
