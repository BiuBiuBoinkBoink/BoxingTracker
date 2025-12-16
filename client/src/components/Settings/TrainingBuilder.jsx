import { useState } from 'react'
import { X, Plus, Trash2, GripVertical } from 'lucide-react'

function TrainingBuilder({ onClose }) {
  const [programName, setProgramName] = useState('')
  const [programType, setProgramType] = useState('strength')
  const [exercises, setExercises] = useState([
    { name: 'Push-ups', sets: 3, reps: 15, rest: 60 },
    { name: 'Squats', sets: 3, reps: 20, rest: 60 },
  ])

  const addExercise = () => {
    setExercises([
      ...exercises,
      { name: 'New Exercise', sets: 3, reps: 10, rest: 60 },
    ])
  }

  const removeExercise = (index) => {
    setExercises(exercises.filter((_, i) => i !== index))
  }

  const updateExercise = (index, field, value) => {
    const updated = [...exercises]
    updated[index][field] = value
    setExercises(updated)
  }

  const getTotalSets = () => {
    return exercises.reduce((total, ex) => total + ex.sets, 0)
  }

  const getEstimatedDuration = () => {
    const totalSets = exercises.reduce((sum, ex) => sum + ex.sets, 0)
    const totalRest = exercises.reduce((sum, ex) => sum + (ex.sets * ex.rest), 0)
    const workTime = totalSets * 30 // Estimate 30 seconds per set
    const totalSeconds = workTime + totalRest
    const mins = Math.floor(totalSeconds / 60)
    return `~${mins} minutes`
  }

  const handleSave = () => {
    // TODO: Save program to API
    console.log('Saving program:', { programName, programType, exercises })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-secondary border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Training Program Builder</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Program Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Program Name</label>
                <input
                  type="text"
                  value={programName}
                  onChange={(e) => setProgramName(e.target.value)}
                  placeholder="e.g., Full Body Strength"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Program Type</label>
                <select
                  value={programType}
                  onChange={(e) => setProgramType(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
                >
                  <option value="strength">Strength Training</option>
                  <option value="cardio">Cardio</option>
                  <option value="hiit">HIIT</option>
                  <option value="circuit">Circuit Training</option>
                  <option value="endurance">Endurance</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-300">Exercises</h3>
              <button
                onClick={addExercise}
                className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-blue-600 rounded-lg transition-colors"
              >
                <Plus size={20} />
                <span>Add Exercise</span>
              </button>
            </div>

            <div className="space-y-3">
              {exercises.map((exercise, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <button className="text-gray-500 hover:text-gray-300 mt-2 cursor-grab">
                      <GripVertical size={20} />
                    </button>

                    <div className="flex-1 space-y-3">
                      <div className="flex items-center space-x-3">
                        <input
                          type="text"
                          value={exercise.name}
                          onChange={(e) => updateExercise(index, 'name', e.target.value)}
                          className="flex-1 bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white font-medium"
                          placeholder="Exercise name"
                        />
                        <button
                          onClick={() => removeExercise(index)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Sets</label>
                          <input
                            type="number"
                            value={exercise.sets}
                            onChange={(e) => updateExercise(index, 'sets', parseInt(e.target.value))}
                            min="1"
                            max="10"
                            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Reps</label>
                          <input
                            type="number"
                            value={exercise.reps}
                            onChange={(e) => updateExercise(index, 'reps', parseInt(e.target.value))}
                            min="1"
                            max="100"
                            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Rest (sec)</label>
                          <input
                            type="number"
                            value={exercise.rest}
                            onChange={(e) => updateExercise(index, 'rest', parseInt(e.target.value))}
                            min="0"
                            max="300"
                            step="15"
                            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="bg-primary bg-opacity-10 border border-primary rounded-lg p-4">
                <div className="text-sm text-gray-400">Total Sets</div>
                <div className="text-2xl font-bold text-primary">{getTotalSets()}</div>
              </div>
              <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
                <div className="text-sm text-gray-400">Estimated Duration</div>
                <div className="text-2xl font-bold text-green-500">{getEstimatedDuration()}</div>
              </div>
            </div>
          </section>

          <section className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3 text-primary">Exercise Library</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                'Push-ups', 'Pull-ups', 'Squats', 'Lunges',
                'Burpees', 'Planks', 'Mountain Climbers', 'Jump Rope',
                'Sit-ups', 'Dips', 'Box Jumps', 'Kettlebell Swings'
              ].map((name) => (
                <button
                  key={name}
                  onClick={() => setExercises([...exercises, { name, sets: 3, reps: 10, rest: 60 }])}
                  className="text-left p-2 bg-gray-700 hover:bg-gray-600 rounded text-sm transition-colors"
                >
                  {name}
                </button>
              ))}
            </div>
          </section>

          <section className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3 text-primary">Program Templates</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">Upper Body</div>
                <div className="text-sm text-gray-400">6 exercises, 30 min</div>
              </button>
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">Lower Body</div>
                <div className="text-sm text-gray-400">6 exercises, 35 min</div>
              </button>
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">Core Blast</div>
                <div className="text-sm text-gray-400">8 exercises, 20 min</div>
              </button>
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">Full Body</div>
                <div className="text-sm text-gray-400">10 exercises, 45 min</div>
              </button>
            </div>
          </section>
        </div>

        <div className="sticky bottom-0 bg-secondary border-t border-gray-800 p-6 flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Save Program
          </button>
        </div>
      </div>
    </div>
  )
}

export default TrainingBuilder
