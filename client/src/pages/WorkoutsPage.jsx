import { useState, useEffect } from 'react'
import axios from 'axios'
import { Trash2, Calendar } from 'lucide-react'

function WorkoutsPage() {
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

  const deleteWorkout = async (id) => {
    if (confirm('Are you sure you want to delete this workout?')) {
      try {
        await axios.delete(`/api/workouts/${id}`)
        setWorkouts(workouts.filter((w) => w.id !== id))
      } catch (error) {
        console.error('Failed to delete workout:', error)
      }
    }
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
      year: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400">Loading workouts...</div>
      </div>
    )
  }

  if (workouts.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-400 mb-2">No workouts yet</h2>
        <p className="text-gray-500">Complete a timer session to see your workouts here</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Workout History</h2>
      <div className="space-y-4">
        {workouts.map((workout) => (
          <div
            key={workout.id}
            className="bg-secondary rounded-lg p-6 border border-gray-800"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 text-gray-400 mb-2">
                  <Calendar size={16} />
                  <span>{formatDate(workout.date)}</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div>
                    <div className="text-sm text-gray-400">Rounds</div>
                    <div className="text-xl font-bold">{workout.rounds}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Round Time</div>
                    <div className="text-xl font-bold">{formatDuration(workout.roundTime)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Rest Time</div>
                    <div className="text-xl font-bold">{formatDuration(workout.restTime)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Total Duration</div>
                    <div className="text-xl font-bold">{formatDuration(workout.duration)}</div>
                  </div>
                </div>
                {workout.notes && (
                  <div className="text-gray-300 text-sm mt-2">
                    <span className="font-semibold">Notes: </span>
                    {workout.notes}
                  </div>
                )}
              </div>
              <button
                onClick={() => deleteWorkout(workout.id)}
                className="text-gray-400 hover:text-accent transition-colors ml-4"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WorkoutsPage
