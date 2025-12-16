import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import Toggle from '../ui/Toggle'
import Slider from '../ui/Slider'
import axios from 'axios'

function AudioSettings({ onClose }) {
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [noVocalCues, setNoVocalCues] = useState(false)
  const [louderRoundChange, setLouderRoundChange] = useState(false)
  const [endOfRoundWarning, setEndOfRoundWarning] = useState(30)
  const [masterVolume, setMasterVolume] = useState(80)
  const [bellVolume, setBellVolume] = useState(100)
  const [voiceVolume, setVoiceVolume] = useState(80)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await axios.get('/api/settings')
      if (response.data) {
        setSoundEnabled(response.data.soundEnabled)
        setNoVocalCues(response.data.noVocalCues)
        setLouderRoundChange(response.data.louderRoundChange)
        setEndOfRoundWarning(response.data.endOfRoundWarning)
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error)
    }
  }

  const handleSave = async () => {
    try {
      await axios.post('/api/settings', {
        soundEnabled,
        noVocalCues,
        louderRoundChange,
        endOfRoundWarning,
        notificationsEnabled: true,
      })
      onClose()
    } catch (error) {
      console.error('Failed to save settings:', error)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-secondary border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Audio Settings</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">General</h3>
            <div className="space-y-2">
              <Toggle
                label="Sound effects enabled"
                checked={soundEnabled}
                onChange={setSoundEnabled}
              />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Volume Controls</h3>
            <div className="space-y-4">
              <Slider
                label="Master Volume"
                value={masterVolume}
                onChange={setMasterVolume}
                min={0}
                max={100}
                step={5}
                formatValue={(val) => `${val}%`}
              />
              <Slider
                label="Bell Sound"
                value={bellVolume}
                onChange={setBellVolume}
                min={0}
                max={100}
                step={5}
                formatValue={(val) => `${val}%`}
              />
              <Slider
                label="Voice Announcements"
                value={voiceVolume}
                onChange={setVoiceVolume}
                min={0}
                max={100}
                step={5}
                formatValue={(val) => `${val}%`}
              />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Timer Audio</h3>
            <div className="space-y-2">
              <Toggle
                label="Vocal cues (round announcements)"
                checked={!noVocalCues}
                onChange={(val) => setNoVocalCues(!val)}
                disabled={!soundEnabled}
              />
              <Toggle
                label="Louder round change bell"
                checked={louderRoundChange}
                onChange={setLouderRoundChange}
                disabled={!soundEnabled}
              />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Warnings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <span className="text-white">End of round warning</span>
                <select
                  value={endOfRoundWarning}
                  onChange={(e) => setEndOfRoundWarning(Number(e.target.value))}
                  disabled={!soundEnabled}
                  className="bg-gray-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                >
                  <option value={0}>Off</option>
                  <option value={10}>10 seconds</option>
                  <option value={20}>20 seconds</option>
                  <option value={30}>30 seconds</option>
                  <option value={45}>45 seconds</option>
                  <option value={60}>1 minute</option>
                </select>
              </div>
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
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default AudioSettings
