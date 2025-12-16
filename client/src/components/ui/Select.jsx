import { ChevronDown } from 'lucide-react'

function Select({ label, value, onChange, options }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-white">{label}</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-gray-700 text-white px-4 py-2 pr-10 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
          size={20}
        />
      </div>
    </div>
  )
}

export default Select
