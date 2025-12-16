import { useState, useEffect } from 'react'
import axios from 'axios'
import {
  ChevronRight,
  Edit,
  HelpCircle,
  Dumbbell,
  Settings as SettingsIcon,
  Volume2,
  Bell,
  ClipboardList,
  Activity,
} from 'lucide-react'
import HowToUseApp from '../components/Settings/HowToUseApp'
import HowToLearnBoxing from '../components/Settings/HowToLearnBoxing'
import AppPreferences from '../components/Settings/AppPreferences'
import AudioSettings from '../components/Settings/AudioSettings'
import NotificationsMotivation from '../components/Settings/NotificationsMotivation'
import ExerciseBuilder from '../components/Settings/ExerciseBuilder'
import TrainingBuilder from '../components/Settings/TrainingBuilder'

function SettingsPage() {
  const [profile, setProfile] = useState({
    boxingLevel: 'Beginner',
    fitnessLevel: 'Beginner',
    stance: 'Orthodox',
    weight: 90,
    gender: 'Other',
  })

  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showHowToUse, setShowHowToUse] = useState(false)
  const [showHowToLearn, setShowHowToLearn] = useState(false)
  const [showAppPreferences, setShowAppPreferences] = useState(false)
  const [showAudioSettings, setShowAudioSettings] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showExerciseBuilder, setShowExerciseBuilder] = useState(false)
  const [showTrainingBuilder, setShowTrainingBuilder] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/api/profile')
      if (response.data) {
        setProfile(response.data)
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    }
  }

  const saveProfile = async () => {
    try {
      await axios.post('/api/profile', profile)
      setShowEditProfile(false)
    } catch (error) {
      console.error('Failed to save profile:', error)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* User Profile Section */}
      <div>
        <h3 className="text-gray-400 text-sm font-semibold mb-3 uppercase tracking-wider">
          Your Profile
        </h3>
        <div className="bg-secondary rounded-lg p-6 border border-gray-800">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <div className="text-gray-400 text-sm mb-1">Boxing Level</div>
              <div className="text-white text-xl font-semibold">{profile.boxingLevel}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Fitness level</div>
              <div className="text-white text-xl font-semibold">{profile.fitnessLevel}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Stance</div>
              <div className="text-white text-xl font-semibold">{profile.stance}</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Weight</div>
              <div className="text-white text-xl font-semibold">{profile.weight} kg</div>
            </div>
            <div>
              <div className="text-gray-400 text-sm mb-1">Gender</div>
              <div className="text-white text-xl font-semibold">{profile.gender}</div>
            </div>
          </div>

          <button
            onClick={() => setShowEditProfile(true)}
            className="w-full flex items-center justify-between p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Edit size={20} className="text-primary" />
              <span className="text-white font-medium">Edit your profile and equipment</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Help Section */}
      <div>
        <h3 className="text-gray-400 text-sm font-semibold mb-3 uppercase tracking-wider">
          Help
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => setShowHowToUse(true)}
            className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <HelpCircle size={20} className="text-gray-400" />
              <span className="text-white font-medium">How to use the app</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
          <button
            onClick={() => setShowHowToLearn(true)}
            className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Dumbbell size={20} className="text-gray-400" />
              <span className="text-white font-medium">How to learn boxing</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Personalization Section */}
      <div>
        <h3 className="text-gray-400 text-sm font-semibold mb-3 uppercase tracking-wider">
          Personalization
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => setShowAppPreferences(true)}
            className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <SettingsIcon size={20} className="text-gray-400" />
              <span className="text-white font-medium">App preferences</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
          <button
            onClick={() => setShowAudioSettings(true)}
            className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Volume2 size={20} className="text-gray-400" />
              <span className="text-white font-medium">Audio settings</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
          <button
            onClick={() => setShowNotifications(true)}
            className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Bell size={20} className="text-gray-400" />
              <span className="text-white font-medium">Notifications & motivation</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Create Exercises Section */}
      <div>
        <h3 className="text-gray-400 text-sm font-semibold mb-3 uppercase tracking-wider">
          Create Exercises
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => setShowExerciseBuilder(true)}
            className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <ClipboardList size={20} className="text-gray-400" />
              <span className="text-white font-medium">Exercise builder</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
          <button
            onClick={() => setShowTrainingBuilder(true)}
            className="w-full bg-secondary rounded-lg p-4 border border-gray-800 flex items-center justify-between hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Activity size={20} className="text-gray-400" />
              <span className="text-white font-medium">Strength & cardio training builder</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setShowEditProfile(false)}
        >
          <div
            className="bg-secondary rounded-lg p-6 max-w-md w-full border border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-6">Edit Profile</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Boxing Level</label>
                <select
                  value={profile.boxingLevel}
                  onChange={(e) => setProfile({ ...profile, boxingLevel: e.target.value })}
                  className="w-full bg-background border border-gray-700 rounded px-4 py-2 text-white"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>Pro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Fitness Level</label>
                <select
                  value={profile.fitnessLevel}
                  onChange={(e) => setProfile({ ...profile, fitnessLevel: e.target.value })}
                  className="w-full bg-background border border-gray-700 rounded px-4 py-2 text-white"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Stance</label>
                <select
                  value={profile.stance}
                  onChange={(e) => setProfile({ ...profile, stance: e.target.value })}
                  className="w-full bg-background border border-gray-700 rounded px-4 py-2 text-white"
                >
                  <option>Orthodox</option>
                  <option>Southpaw</option>
                  <option>Switch</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={profile.weight}
                  onChange={(e) => setProfile({ ...profile, weight: Number(e.target.value) })}
                  className="w-full bg-background border border-gray-700 rounded px-4 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Gender</label>
                <select
                  value={profile.gender}
                  onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                  className="w-full bg-background border border-gray-700 rounded px-4 py-2 text-white"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowEditProfile(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveProfile}
                className="flex-1 bg-primary hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* All Modals */}
      {showHowToUse && <HowToUseApp onClose={() => setShowHowToUse(false)} />}
      {showHowToLearn && <HowToLearnBoxing onClose={() => setShowHowToLearn(false)} />}
      {showAppPreferences && <AppPreferences onClose={() => setShowAppPreferences(false)} />}
      {showAudioSettings && <AudioSettings onClose={() => setShowAudioSettings(false)} />}
      {showNotifications && <NotificationsMotivation onClose={() => setShowNotifications(false)} />}
      {showExerciseBuilder && <ExerciseBuilder onClose={() => setShowExerciseBuilder(false)} />}
      {showTrainingBuilder && <TrainingBuilder onClose={() => setShowTrainingBuilder(false)} />}
    </div>
  )
}

export default SettingsPage
