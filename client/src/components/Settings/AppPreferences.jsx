import { useState } from 'react'
import { X } from 'lucide-react'
import Toggle from '../ui/Toggle'
import Select from '../ui/Select'

function AppPreferences({ onClose }) {
  const [darkMode, setDarkMode] = useState(true)
  const [autoSave, setAutoSave] = useState(true)
  const [showTips, setShowTips] = useState(true)
  const [language, setLanguage] = useState('en')
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY')
  const [timeFormat, setTimeFormat] = useState('12h')

  const handleSave = () => {
    // TODO: Save preferences to API
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-secondary border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">App Preferences</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Display</h3>
            <div className="space-y-2">
              <Toggle
                label="Dark Mode"
                checked={darkMode}
                onChange={setDarkMode}
              />
              <Toggle
                label="Show helpful tips"
                checked={showTips}
                onChange={setShowTips}
              />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Workout</h3>
            <div className="space-y-2">
              <Toggle
                label="Auto-save workouts"
                checked={autoSave}
                onChange={setAutoSave}
              />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Localization</h3>
            <div className="space-y-3">
              <Select
                label="Language"
                value={language}
                onChange={setLanguage}
                options={[
                  { value: 'en', label: 'English' },
                  { value: 'es', label: 'Español' },
                  { value: 'fr', label: 'Français' },
                  { value: 'de', label: 'Deutsch' },
                  { value: 'pt', label: 'Português' },
                ]}
              />
              <Select
                label="Date Format"
                value={dateFormat}
                onChange={setDateFormat}
                options={[
                  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
                ]}
              />
              <Select
                label="Time Format"
                value={timeFormat}
                onChange={setTimeFormat}
                options={[
                  { value: '12h', label: '12-hour' },
                  { value: '24h', label: '24-hour' },
                ]}
              />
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

export default AppPreferences
