import { Flame } from 'lucide-react'
import { formatNumber } from '../../utils/statsCalculations'

function CaloriesSummary({ calories, loading }) {
  if (loading) {
    return (
      <div className="bg-secondary rounded-lg p-6 border border-gray-800 animate-pulse">
        <div className="h-16 bg-gray-700 rounded"></div>
      </div>
    )
  }

  return (
    <div className="bg-secondary rounded-lg p-6 border border-gray-800">
      <div className="flex items-start justify-between mb-3">
        <Flame size={48} className="text-orange-500" />
      </div>
      <div className="text-4xl font-bold mb-1 text-orange-500">
        {formatNumber(calories)} cal
      </div>
      <div className="text-sm text-gray-400">Estimated calories burned</div>
      <div className="mt-2 text-xs text-gray-500">
        Based on your weight and workout duration
      </div>
    </div>
  )
}

export default CaloriesSummary
