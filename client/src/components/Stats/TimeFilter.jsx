function TimeFilter({ selectedPeriod, onPeriodChange }) {
  const periods = [
    { value: 'W', label: 'W' },
    { value: 'M', label: 'M' },
    { value: '6M', label: '6M' },
    { value: 'Y', label: 'Y' },
    { value: 'Max', label: 'Max' },
  ]

  return (
    <div className="flex items-center justify-center space-x-2 mb-6">
      {periods.map((period) => (
        <button
          key={period.value}
          onClick={() => onPeriodChange(period.value)}
          className={`px-6 py-2 rounded-lg font-semibold transition-colors min-w-[60px] ${
            selectedPeriod === period.value
              ? 'bg-primary text-white'
              : 'bg-secondary text-gray-400 hover:text-white hover:bg-gray-700'
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  )
}

export default TimeFilter
