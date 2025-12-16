import { ChevronLeft, ChevronRight } from 'lucide-react'

function Calendar({ workoutDates, selectedDate, onDateSelect, currentMonth, onMonthChange }) {
  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth)

  const prevMonth = () => {
    const newDate = new Date(currentMonth)
    newDate.setMonth(newDate.getMonth() - 1)
    onMonthChange(newDate)
  }

  const nextMonth = () => {
    const newDate = new Date(currentMonth)
    newDate.setMonth(newDate.getMonth() + 1)
    onMonthChange(newDate)
  }

  const isWorkoutDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return workoutDates.includes(dateStr)
  }

  const isToday = (day) => {
    const today = new Date()
    return (
      today.getDate() === day &&
      today.getMonth() === month &&
      today.getFullYear() === year
    )
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const dayNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

  const days = []
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < (startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1); i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />)
  }

  // Add cells for each day of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const hasWorkout = isWorkoutDay(day)
    const isTodayDate = isToday(day)

    days.push(
      <button
        key={day}
        onClick={() => onDateSelect && onDateSelect(day)}
        className={`aspect-square flex items-center justify-center rounded-lg transition-colors ${
          isTodayDate
            ? 'bg-primary text-white font-bold'
            : hasWorkout
            ? 'bg-gray-700 text-white font-semibold'
            : 'text-gray-400 hover:bg-gray-800'
        }`}
      >
        {day}
      </button>
    )
  }

  return (
    <div className="bg-secondary rounded-lg p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <h3 className="text-xl font-semibold">
          {monthNames[month]} {year}
        </h3>
        <button
          onClick={nextMonth}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {dayNames.map((day, index) => (
          <div key={index} className="text-center text-gray-400 text-sm font-medium">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days}
      </div>
    </div>
  )
}

export default Calendar
