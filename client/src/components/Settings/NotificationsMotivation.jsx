import { useState } from 'react'
import { X } from 'lucide-react'
import Toggle from '../ui/Toggle'
import Select from '../ui/Select'

function NotificationsMotivation({ onClose }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [workoutReminders, setWorkoutReminders] = useState(true)
  const [streakReminders, setStreakReminders] = useState(true)
  const [motivationalQuotes, setMotivationalQuotes] = useState(true)
  const [achievementAlerts, setAchievementAlerts] = useState(true)
  const [reminderTime, setReminderTime] = useState('18:00')
  const [reminderFrequency, setReminderFrequency] = useState('daily')

  const handleSave = () => {
    // TODO: Save to API
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-secondary border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Notifications & Motivation</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">General</h3>
            <div className="space-y-2">
              <Toggle
                label="Enable notifications"
                checked={notificationsEnabled}
                onChange={setNotificationsEnabled}
              />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Workout Reminders</h3>
            <div className="space-y-2">
              <Toggle
                label="Daily workout reminders"
                checked={workoutReminders}
                onChange={setWorkoutReminders}
                disabled={!notificationsEnabled}
              />
              <Toggle
                label="Streak maintenance reminders"
                checked={streakReminders}
                onChange={setStreakReminders}
                disabled={!notificationsEnabled}
              />
            </div>

            {workoutReminders && notificationsEnabled && (
              <div className="mt-4 space-y-3">
                <Select
                  label="Reminder Frequency"
                  value={reminderFrequency}
                  onChange={setReminderFrequency}
                  options={[
                    { value: 'daily', label: 'Daily' },
                    { value: 'weekdays', label: 'Weekdays Only' },
                    { value: 'custom', label: 'Custom Days' },
                  ]}
                />
                <div className="flex items-center justify-between py-3">
                  <span className="text-white">Reminder Time</span>
                  <input
                    type="time"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    className="bg-gray-700 text-white px-4 py-2 rounded-lg"
                  />
                </div>
              </div>
            )}
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Motivation</h3>
            <div className="space-y-2">
              <Toggle
                label="Daily motivational quotes"
                checked={motivationalQuotes}
                onChange={setMotivationalQuotes}
                disabled={!notificationsEnabled}
              />
              <Toggle
                label="Achievement alerts"
                checked={achievementAlerts}
                onChange={setAchievementAlerts}
                disabled={!notificationsEnabled}
              />
            </div>
          </section>

          <section className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3 text-primary">Preview Messages</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>• "Time to train! Your body is waiting."</p>
              <p>• "Don't break the streak! 5 days and counting."</p>
              <p>• "Champions train when others rest."</p>
              <p>• "New achievement: 50 rounds completed!"</p>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Do Not Disturb</h3>
            <div className="bg-gray-800 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-white">Quiet Hours Start</span>
                <input
                  type="time"
                  defaultValue="22:00"
                  className="bg-gray-700 text-white px-4 py-2 rounded-lg"
                  disabled={!notificationsEnabled}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white">Quiet Hours End</span>
                <input
                  type="time"
                  defaultValue="08:00"
                  className="bg-gray-700 text-white px-4 py-2 rounded-lg"
                  disabled={!notificationsEnabled}
                />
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

export default NotificationsMotivation
