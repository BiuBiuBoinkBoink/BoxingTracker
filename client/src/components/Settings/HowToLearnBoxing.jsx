import { X, ExternalLink } from 'lucide-react'

function HowToLearnBoxing({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-secondary rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-800">
        <div className="sticky top-0 bg-secondary border-b border-gray-800 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">How to Learn Boxing</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Basics First</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• <strong>Stance:</strong> Feet shoulder-width apart, non-dominant foot forward</li>
              <li>• <strong>Guard:</strong> Hands up, chin down, elbows protecting ribs</li>
              <li>• <strong>Footwork:</strong> Stay on the balls of your feet, move smoothly</li>
              <li>• <strong>Breathing:</strong> Exhale sharply with each punch</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Basic Punches</h3>
            <div className="space-y-3">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-white mb-2">1. Jab (Lead Hand)</h4>
                <p className="text-gray-300 text-sm">Quick, straight punch with your front hand. Used for distance and setup.</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-white mb-2">2. Cross (Rear Hand)</h4>
                <p className="text-gray-300 text-sm">Powerful straight punch from your back hand. Rotate your hips.</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-white mb-2">3. Hook</h4>
                <p className="text-gray-300 text-sm">Curved punch to the side. Can be thrown with either hand.</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-white mb-2">4. Uppercut</h4>
                <p className="text-gray-300 text-sm">Upward punch targeting the chin. Powerful close-range strike.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Training Tips</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Start with shadowboxing to learn form</li>
              <li>• Use a mirror to check your technique</li>
              <li>• Practice combinations: 1-2 (jab-cross)</li>
              <li>• Build endurance with 3-minute rounds</li>
              <li>• Focus on defense: slips, rolls, blocks</li>
              <li>• Stay relaxed - tension wastes energy</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Beginner Workout</h3>
            <div className="bg-gray-800 p-4 rounded-lg space-y-2 text-gray-300">
              <p>• <strong>Warmup:</strong> 5 minutes jump rope or jogging</p>
              <p>• <strong>Shadowboxing:</strong> 3 rounds x 3 minutes</p>
              <p>• <strong>Heavy bag:</strong> 3 rounds x 3 minutes</p>
              <p>• <strong>Speed bag:</strong> 2 rounds x 2 minutes</p>
              <p>• <strong>Cooldown:</strong> Stretching and breathing</p>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Safety</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Always wrap your hands properly</li>
              <li>• Use quality gloves for bag work</li>
              <li>• Start slow and build intensity</li>
              <li>• Listen to your body - rest when needed</li>
              <li>• Stay hydrated throughout training</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-3 text-primary">Resources</h3>
            <div className="space-y-2">
              <a
                href="https://www.youtube.com/results?search_query=boxing+basics+for+beginners"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <span className="text-white">YouTube: Boxing Basics</span>
                <ExternalLink size={20} className="text-gray-400" />
              </a>
              <a
                href="https://www.youtube.com/results?search_query=shadowboxing+tutorial"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <span className="text-white">YouTube: Shadowboxing Guide</span>
                <ExternalLink size={20} className="text-gray-400" />
              </a>
            </div>
          </section>
        </div>

        <div className="sticky bottom-0 bg-secondary border-t border-gray-800 p-6">
          <button
            onClick={onClose}
            className="w-full bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Start Training!
          </button>
        </div>
      </div>
    </div>
  )
}

export default HowToLearnBoxing
