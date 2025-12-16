import { useState } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'
import Slider from '../ui/Slider'

function ExerciseBuilder({ onClose }) {
  const [exerciseName, setExerciseName] = useState('')
  const [exerciseType, setExerciseType] = useState('boxing')
  const [intervals, setIntervals] = useState([
    { name: 'Work', duration: 30, type: 'work' },
    { name: 'Rest', duration: 10, type: 'rest' },
  ])

  const addInterval = () => {
    setIntervals([
      ...intervals,
      { name: 'New Interval', duration: 30, type: 'work' },
    ])
  }

  const removeInterval = (index) => {
    setIntervals(intervals.filter((_, i) => i !== index))
  }

  const updateInterval = (index, field, value) => {
    const updated = [...intervals]
    updated[index][field] = value
    setIntervals(updated)
  }

  const getTotalDuration = () => {
    return intervals.reduce((total, interval) => total + interval.duration, 0)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSave = () => {
    // TODO: Save exercise to API
    console.log('Saving exercise:', { exerciseName, exerciseType, intervals })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-secondary border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Exercise Builder</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Exercise Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Exercise Name</label>
                <input
                  type="text"
                  value={exerciseName}
                  onChange={(e) => setExerciseName(e.target.value)}
                  placeholder="e.g., HIIT Shadowboxing"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Type</label>
                <select
                  value={exerciseType}
                  onChange={(e) => setExerciseType(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
                >
                  <option value="boxing">Boxing</option>
                  <option value="hiit">HIIT</option>
                  <option value="conditioning">Conditioning</option>
                  <option value="technique">Technique</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-300">Intervals</h3>
              <button
                onClick={addInterval}
                className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-blue-600 rounded-lg transition-colors"
              >
                <Plus size={20} />
                <span>Add Interval</span>
              </button>
            </div>

            <div className="space-y-4">
              {intervals.map((interval, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <input
                      type="text"
                      value={interval.name}
                      onChange={(e) => updateInterval(index, 'name', e.target.value)}
                      className="bg-gray-700 border border-gray-600 rounded px-3 py-1 text-white font-medium"
                    />
                    <button
                      onClick={() => removeInterval(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <Slider
                      label="Duration"
                      value={interval.duration}
                      onChange={(val) => updateInterval(index, 'duration', val)}
                      min={5}
                      max={300}
                      step={5}
                      formatValue={formatTime}
                    />
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-400">Type</label>
                      <select
                        value={interval.type}
                        onChange={(e) => updateInterval(index, 'type', e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
                      >
                        <option value="work">Work</option>
                        <option value="rest">Rest</option>
                        <option value="warmup">Warmup</option>
                        <option value="cooldown">Cooldown</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 bg-primary bg-opacity-10 border border-primary rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Total Duration:</span>
                <span className="text-2xl font-bold text-primary">
                  {formatTime(getTotalDuration())}
                </span>
              </div>
            </div>
          </section>

          <section className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3 text-primary">Quick Templates</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">Tabata (20/10)</div>
                <div className="text-sm text-gray-400">8 rounds, 4 minutes</div>
              </button>
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">EMOM</div>
                <div className="text-sm text-gray-400">Every minute on minute</div>
              </button>
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">Pyramid</div>
                <div className="text-sm text-gray-400">Ascending intervals</div>
              </button>
              <button className="text-left p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                <div className="font-medium">AMRAP</div>
                <div className="text-sm text-gray-400">As many reps as possible</div>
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
            Save Exercise
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExerciseBuilder
