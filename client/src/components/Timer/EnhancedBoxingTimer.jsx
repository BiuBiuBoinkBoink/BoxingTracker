import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import { Play, Pause, RotateCcw, Save } from 'lucide-react'
import Slider from '../ui/Slider'
import Toggle from '../ui/Toggle'
import Select from '../ui/Select'

const TIMER_PRESETS = [
  { value: 'custom', label: 'Custom' },
  { value: 'pro-boxing', label: 'Pro boxing' },
  { value: 'amateur-boxing', label: 'Amateur boxing' },
  { value: 'training', label: 'Training' },
  { value: 'sparring', label: 'Sparring' },
]

const PRESET_CONFIGS = {
  'pro-boxing': { rounds: 12, roundTime: 180, restTime: 60, warmupTime: 0 },
  'amateur-boxing': { rounds: 3, roundTime: 180, restTime: 60, warmupTime: 0 },
  'training': { rounds: 6, roundTime: 180, restTime: 60, warmupTime: 300 },
  'sparring': { rounds: 4, roundTime: 180, restTime: 90, warmupTime: 180 },
}

function EnhancedBoxingTimer() {
  // Timer configuration
  const [rounds, setRounds] = useState(3)
  const [roundTime, setRoundTime] = useState(180) // 3 minutes
  const [restTime, setRestTime] = useState(60) // 1 minute
  const [warmupTime, setWarmupTime] = useState(0)
  const [selectedPreset, setSelectedPreset] = useState('custom')

  // Timer state
  const [currentRound, setCurrentRound] = useState(0) // 0 = warmup, 1+ = actual rounds
  const [timeLeft, setTimeLeft] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isResting, setIsResting] = useState(false)
  const [isWarmup, setIsWarmup] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  // Advanced settings
  const [noVocalCues, setNoVocalCues] = useState(false)
  const [louderRoundChange, setLouderRoundChange] = useState(false)
  const [endOfRoundWarning, setEndOfRoundWarning] = useState(30)

  // Workout notes
  const [notes, setNotes] = useState('')

  const intervalRef = useRef(null)
  const audioRef = useRef(null)
  const startTimeRef = useRef(null)

  useEffect(() => {
    audioRef.current = new (window.AudioContext || window.webkitAudioContext)()
  }, [])

  useEffect(() => {
    if (!isRunning) return

    if (timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else {
      handleTimeComplete()
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, timeLeft])

  // Update timer when settings change
  useEffect(() => {
    if (!isRunning && currentRound === 0 && !isWarmup) {
      if (warmupTime > 0) {
        setTimeLeft(warmupTime)
      } else {
        setTimeLeft(roundTime)
      }
    }
  }, [rounds, roundTime, restTime, warmupTime, currentRound, isWarmup, isRunning])

  const handleTimeComplete = () => {
    playBeep(louderRoundChange)

    if (isWarmup) {
      setIsWarmup(false)
      setCurrentRound(1)
      setTimeLeft(roundTime)
      setIsResting(false)
    } else if (isResting) {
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
      if (currentRound < rounds) {
        setTimeLeft(restTime)
        setIsResting(true)
      } else {
        setIsComplete(true)
        setIsRunning(false)
        saveWorkout()
      }
    }
  }

  const playBeep = (louder = false) => {
    const oscillator = audioRef.current.createOscillator()
    const gainNode = audioRef.current.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioRef.current.destination)

    oscillator.frequency.value = louder ? 1000 : 800
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(louder ? 0.5 : 0.3, audioRef.current.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioRef.current.currentTime + (louder ? 0.8 : 0.5)
    )

    oscillator.start(audioRef.current.currentTime)
    oscillator.stop(audioRef.current.currentTime + (louder ? 0.8 : 0.5))
  }

  const speakText = (text) => {
    if (noVocalCues || !('speechSynthesis' in window)) return

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1.0
    utterance.pitch = 1.0
    window.speechSynthesis.speak(utterance)
  }

  const saveWorkout = async () => {
    const totalDuration = (warmupTime > 0 ? warmupTime : 0) + rounds * (roundTime + restTime) - restTime

    try {
      await axios.post('/api/workouts', {
        duration: totalDuration,
        rounds,
        roundTime,
        restTime,
        warmupTime,
        notes: notes || null,
        presetName: selectedPreset !== 'custom' ? TIMER_PRESETS.find(p => p.value === selectedPreset)?.label : null,
      })
    } catch (error) {
      console.error('Failed to save workout:', error)
    }
  }

  const handleStartPause = () => {
    if (!isRunning) {
      if (currentRound === 0 && !isWarmup) {
        startTimeRef.current = Date.now()
        if (warmupTime > 0) {
          setIsWarmup(true)
          setCurrentRound(0)
          setTimeLeft(warmupTime)
          speakText('Warmup started')
        } else {
          setCurrentRound(1)
          setTimeLeft(roundTime)
          speakText('Round 1, Fight!')
        }
      }
    }
    setIsRunning(!isRunning)
  }

  const handleReset = () => {
    setIsRunning(false)
    setCurrentRound(0)
    setIsWarmup(false)
    setTimeLeft(warmupTime > 0 ? warmupTime : roundTime)
    setIsResting(false)
    setIsComplete(false)
    setNotes('')
    clearInterval(intervalRef.current)
  }

  const handlePresetChange = (preset) => {
    setSelectedPreset(preset)
    if (preset !== 'custom' && PRESET_CONFIGS[preset]) {
      const config = PRESET_CONFIGS[preset]
      setRounds(config.rounds)
      setRoundTime(config.roundTime)
      setRestTime(config.restTime)
      setWarmupTime(config.warmupTime)
      handleReset()
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const calculateTotalTime = () => {
    const totalWorkout = rounds * (roundTime + restTime) - restTime
    const total = (warmupTime > 0 ? warmupTime : 0) + totalWorkout
    return formatTime(total)
  }

  const getTimerStatus = () => {
    if (isComplete) return { text: 'Complete!', color: 'text-green-500' }
    if (isWarmup) return { text: 'WARMUP', color: 'text-yellow-500' }
    if (isResting) return { text: 'REST', color: 'text-accent' }
    return { text: 'FIGHT', color: 'text-primary' }
  }

  const status = getTimerStatus()

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-secondary rounded-lg p-6 border border-gray-800 mb-4">
        {/* Timer Display - shown when timer is active */}
        {(isRunning || isComplete || currentRound > 0) && (
          <div className="text-center mb-8">
            <div className="text-lg text-gray-400 mb-2">
              {isWarmup ? 'Warmup' : `Round ${currentRound} of ${rounds}`}
            </div>
            <div className={`text-8xl font-bold mb-4 ${status.color}`}>
              {formatTime(timeLeft)}
            </div>
            <div className="text-2xl font-semibold">
              <span className={status.color}>{status.text}</span>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex justify-center space-x-4 mb-6">
          <button
            onClick={handleStartPause}
            disabled={isComplete}
            className={`flex items-center space-x-2 px-8 py-4 rounded-lg font-semibold text-lg transition-colors ${
              isComplete
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-amber-500 hover:bg-amber-600 text-white'
            }`}
          >
            {isRunning ? <Pause size={24} /> : <Play size={24} />}
            <span>{isRunning ? 'Pause' : 'START TIMER'}</span>
          </button>

          {(isRunning || currentRound > 0) && (
            <button
              onClick={handleReset}
              className="flex items-center space-x-2 px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold text-lg transition-colors"
            >
              <RotateCcw size={24} />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Workout Complete Notes */}
        {isComplete && (
          <div className="mt-6">
            <label className="block text-sm font-medium mb-2">Workout Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did the workout feel?"
              className="w-full bg-background border border-gray-700 rounded px-4 py-2 h-24 resize-none text-white"
            />
          </div>
        )}
      </div>

      {/* Settings - shown when timer is not running */}
      {!isRunning && currentRound === 0 && !isComplete && (
        <div className="bg-secondary rounded-lg p-6 border border-gray-800">
          <h3 className="text-xl font-bold mb-4">ROUNDS</h3>

          <Slider
            label={`${rounds} rounds`}
            value={rounds}
            onChange={(val) => {
              setRounds(val)
              setSelectedPreset('custom')
            }}
            min={1}
            max={12}
            step={1}
            formatValue={(val) => `${val} rounds`}
          />

          <Slider
            label={`${formatTime(roundTime)} / round`}
            value={roundTime}
            onChange={(val) => {
              setRoundTime(val)
              setSelectedPreset('custom')
            }}
            min={30}
            max={600}
            step={30}
            formatValue={formatTime}
          />

          <Slider
            label={`${formatTime(restTime)} rest`}
            value={restTime}
            onChange={(val) => {
              setRestTime(val)
              setSelectedPreset('custom')
            }}
            min={15}
            max={180}
            step={15}
            formatValue={formatTime}
          />

          <div className="text-right text-gray-400 text-sm mt-2">
            Total workout time: {calculateTotalTime()}
          </div>

          <div className="border-t border-gray-700 mt-6 pt-6">
            <h3 className="text-xl font-bold mb-4">LOAD A TIMER</h3>
            <Select
              label="Use rules from"
              value={selectedPreset}
              onChange={handlePresetChange}
              options={TIMER_PRESETS}
            />
          </div>

          <div className="border-t border-gray-700 mt-6 pt-6">
            <h3 className="text-xl font-bold mb-4">ADVANCED</h3>

            <Toggle
              label="No vocal cues"
              checked={noVocalCues}
              onChange={setNoVocalCues}
            />

            <Toggle
              label="Louder round change"
              checked={louderRoundChange}
              onChange={setLouderRoundChange}
            />

            <div className="flex items-center justify-between py-3">
              <span className="text-white">End of round warning</span>
              <Select
                value={endOfRoundWarning.toString()}
                onChange={(val) => setEndOfRoundWarning(Number(val))}
                options={[
                  { value: '0', label: 'Off' },
                  { value: '10', label: '0:10' },
                  { value: '20', label: '0:20' },
                  { value: '30', label: '0:30' },
                  { value: '45', label: '0:45' },
                  { value: '60', label: '1:00' },
                ]}
              />
            </div>

            <Slider
              label={`${formatTime(warmupTime)} warmup`}
              value={warmupTime}
              onChange={(val) => {
                setWarmupTime(val)
                setSelectedPreset('custom')
              }}
              min={0}
              max={600}
              step={30}
              formatValue={formatTime}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default EnhancedBoxingTimer
