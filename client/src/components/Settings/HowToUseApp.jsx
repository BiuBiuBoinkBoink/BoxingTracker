import { X } from 'lucide-react'

function HowToUseApp({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-secondary border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">How to Use the App</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Timer</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Use sliders to set rounds, round time, and rest time</li>
              <li>• Choose from preset timers (Pro boxing, Amateur, Training, Sparring)</li>
              <li>• Add warmup time before your workout starts</li>
              <li>• Enable vocal cues to hear round announcements</li>
              <li>• Set end-of-round warnings to prepare for transitions</li>
              <li>• Press START TIMER to begin your workout</li>
              <li>• Add notes after completing your workout</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Progress</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Track your workout streak at the top</li>
              <li>• View total rounds completed</li>
              <li>• Calendar shows all days you trained</li>
              <li>• Tap on workouts in the log to see details</li>
              <li>• Check "See more stats" for advanced analytics</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Profile & Settings</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Set your boxing and fitness level</li>
              <li>• Choose your stance (Orthodox, Southpaw, Switch)</li>
              <li>• Track your weight and personal info</li>
              <li>• Customize audio settings for your preference</li>
              <li>• Manage notifications and motivation messages</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Tips</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Workout data is saved automatically</li>
              <li>• Keep your streak going for motivation!</li>
              <li>• Use presets for standard training sessions</li>
              <li>• Customize timers for specific drills</li>
              <li>• Review your progress regularly</li>
            </ul>
          </section>
        </div>

        <div className="sticky bottom-0 bg-secondary border-t border-gray-800 p-6">
          <button
            onClick={onClose}
            className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  )
}

export default HowToUseApp
