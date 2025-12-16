import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { Play, Pause, RotateCcw, Settings } from 'lucide-react'

function BoxingTimer() {
  const [rounds, setRounds] = useState(3)
  const [roundTime, setRoundTime] = useState(180) // 3 minutes
  const [restTime, setRestTime] = useState(60) // 1 minute
  const [currentRound, setCurrentRound] = useState(1)
  const [timeLeft, setTimeLeft] = useState(roundTime)
  const [isRunning, setIsRunning] = useState(false)
  const [isResting, setIsResting] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [notes, setNotes] = useState('')
  const [startTime, setStartTime] = useState(null)

  const intervalRef = useRef(null)
  const audioRef = useRef(null)

  useEffect(() => {
    // Create audio context for beep sound
    audioRef.current = new (window.AudioContext || window.webkitAudioContext)()
  }, [])

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      playBeep()

      if (isResting) {
        if (currentRound < rounds) {
          setCurrentRound((prev) => prev + 1)
          setTimeLeft(roundTime)
          setIsResting(false)
        } else {
          setIsComplete(true)
          setIsRunning(false)
          saveWorkout()
        }
      } else {
        setTimeLeft(restTime)
        setIsResting(true)
      }
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft, isResting, currentRound, rounds, roundTime, restTime])

  const playBeep = () => {
    const oscillator = audioRef.current.createOscillator()
    const gainNode = audioRef.current.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioRef.current.destination)

    oscillator.frequency.value = 800
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0.3, audioRef.current.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioRef.current.currentTime + 0.5
    )

    oscillator.start(audioRef.current.currentTime)
    oscillator.stop(audioRef.current.currentTime + 0.5)
  }

  const saveWorkout = async () => {
    const duration = rounds * (roundTime + restTime) - restTime
    try {
      await axios.post('/api/workouts', {
        duration,
        rounds,
        roundTime,
        restTime,
        notes: notes || null,
      })
    } catch (error) {
      console.error('Failed to save workout:', error)
    }
  }

  const handleStartPause = () => {
    if (!isRunning && currentRound === 1 && timeLeft === roundTime) {
      setStartTime(Date.now())
    }
    setIsRunning(!isRunning)
  }

  const handleReset = () => {
    setIsRunning(false)
    setCurrentRound(1)
    setTimeLeft(roundTime)
    setIsResting(false)
    setIsComplete(false)
    setNotes('')
    clearInterval(intervalRef.current)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (showSettings) {
    return (
      <div className="bg-secondary rounded-lg p-8 max-w-md mx-auto border border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Timer Settings</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Rounds</label>
            <input
              type="number"
              min="1"
              max="12"
              value={rounds}
              onChange={(e) => setRounds(parseInt(e.target.value))}
              className="w-full bg-background border border-gray-700 rounded px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Round Time (seconds)</label>
            <input
              type="number"
              min="30"
              max="600"
              step="30"
              value={roundTime}
              onChange={(e) => setRoundTime(parseInt(e.target.value))}
              className="w-full bg-background border border-gray-700 rounded px-4 py-2"
            />
            <div className="text-sm text-gray-400 mt-1">{formatTime(roundTime)}</div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Rest Time (seconds)</label>
            <input
              type="number"
              min="15"
              max="180"
              step="15"
              value={restTime}
              onChange={(e) => setRestTime(parseInt(e.target.value))}
              className="w-full bg-background border border-gray-700 rounded px-4 py-2"
            />
            <div className="text-sm text-gray-400 mt-1">{formatTime(restTime)}</div>
          </div>

          <button
            onClick={() => {
              setShowSettings(false)
              handleReset()
            }}
            className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Save Settings
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-secondary rounded-lg p-8 max-w-2xl mx-auto border border-gray-800">
      {/* Settings Button */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowSettings(true)}
          className="text-gray-400 hover:text-white transition-colors"
          disabled={isRunning}
        >
          <Settings size={24} />
        </button>
      </div>

      {/* Timer Display */}
      <div className="text-center mb-8">
        <div className="text-lg text-gray-400 mb-2">
          Round {currentRound} of {rounds}
        </div>
        <div className={`text-8xl font-bold mb-4 ${isResting ? 'text-accent' : 'text-primary'}`}>
          {formatTime(timeLeft)}
        </div>
        <div className="text-2xl font-semibold">
          {isComplete ? (
            <span className="text-green-500">Complete!</span>
          ) : isResting ? (
            <span className="text-accent">REST</span>
          ) : (
            <span className="text-primary">FIGHT</span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4 mb-6">
        <button
          onClick={handleStartPause}
          disabled={isComplete}
          className={`flex items-center space-x-2 px-8 py-4 rounded-lg font-semibold text-lg transition-colors ${
            isComplete
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-primary hover:bg-blue-600 text-white'
          }`}
        >
          {isRunning ? <Pause size={24} /> : <Play size={24} />}
          <span>{isRunning ? 'Pause' : 'Start'}</span>
        </button>

        <button
          onClick={handleReset}
          className="flex items-center space-x-2 px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold text-lg transition-colors"
        >
          <RotateCcw size={24} />
          <span>Reset</span>
        </button>
      </div>

      {/* Notes */}
      {isComplete && (
        <div className="mt-6">
          <label className="block text-sm font-medium mb-2">Workout Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How did the workout feel?"
            className="w-full bg-background border border-gray-700 rounded px-4 py-2 h-24 resize-none"
            onBlur={() => {
              if (notes) {
                axios.post('/api/workouts', {
                  duration: rounds * (roundTime + restTime) - restTime,
                  rounds,
                  roundTime,
                  restTime,
                  notes,
                })
              }
            }}
          />
        </div>
      )}

      {/* Workout Summary */}
      <div className="mt-6 pt-6 border-t border-gray-700">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-sm text-gray-400">Rounds</div>
            <div className="text-xl font-bold">{rounds}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Round Time</div>
            <div className="text-xl font-bold">{formatTime(roundTime)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-400">Rest Time</div>
            <div className="text-xl font-bold">{formatTime(restTime)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BoxingTimer
