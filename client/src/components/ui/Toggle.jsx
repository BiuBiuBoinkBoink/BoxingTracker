function Toggle({ label, checked, onChange, disabled = false }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className={`text-white ${disabled ? 'opacity-50' : ''}`}>{label}</span>
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
          checked ? 'bg-emerald-500' : 'bg-gray-600'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-8' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}

export default Toggle
