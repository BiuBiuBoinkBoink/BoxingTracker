// Time period definitions in days
const TIME_PERIODS = {
  W: 7,      // Week
  M: 30,     // Month
  '6M': 180, // 6 Months
  Y: 365,    // Year
  Max: null  // All time
}

/**
 * Filter workouts by time period
 */
export function filterWorkoutsByPeriod(workouts, period) {
  if (period === 'Max') return workouts

  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - TIME_PERIODS[period])

  return workouts.filter(w => new Date(w.date) >= cutoffDate)
}

/**
 * Aggregate workout frequency by time bucket
 * Returns array of {date, count}
 */
export function aggregateWorkoutFrequency(workouts, period) {
  if (workouts.length === 0) return []

  const buckets = {}

  workouts.forEach(workout => {
    const date = new Date(workout.date)
    const bucketKey = getBucketKey(date, period)

    if (!buckets[bucketKey]) {
      buckets[bucketKey] = { date: bucketKey, count: 0 }
    }
    buckets[bucketKey].count++
  })

  return Object.values(buckets).sort((a, b) => new Date(a.date) - new Date(b.date))
}

/**
 * Aggregate total rounds by time bucket
 * Returns array of {date, rounds}
 */
export function aggregateRounds(workouts, period) {
  if (workouts.length === 0) return []

  const buckets = {}

  workouts.forEach(workout => {
    const date = new Date(workout.date)
    const bucketKey = getBucketKey(date, period)

    if (!buckets[bucketKey]) {
      buckets[bucketKey] = { date: bucketKey, rounds: 0 }
    }
    buckets[bucketKey].rounds += workout.rounds
  })

  return Object.values(buckets).sort((a, b) => new Date(a.date) - new Date(b.date))
}

/**
 * Aggregate duration by time bucket
 * Returns array of {date, minutes}
 */
export function aggregateDuration(workouts, period) {
  if (workouts.length === 0) return []

  const buckets = {}

  workouts.forEach(workout => {
    const date = new Date(workout.date)
    const bucketKey = getBucketKey(date, period)

    if (!buckets[bucketKey]) {
      buckets[bucketKey] = { date: bucketKey, minutes: 0 }
    }
    buckets[bucketKey].minutes += Math.round(workout.duration / 60)
  })

  return Object.values(buckets).sort((a, b) => new Date(a.date) - new Date(b.date))
}

/**
 * Get workout type breakdown (preset distribution)
 * Returns array of {name, value, percentage}
 */
export function getWorkoutTypeBreakdown(workouts) {
  if (workouts.length === 0) return []

  const types = {}

  workouts.forEach(workout => {
    const type = workout.presetName || 'Custom'
    if (!types[type]) {
      types[type] = 0
    }
    types[type]++
  })

  const total = workouts.length

  return Object.entries(types).map(([name, value]) => ({
    name,
    value,
    percentage: Math.round((value / total) * 100)
  })).sort((a, b) => b.value - a.value)
}

/**
 * Calculate calories burned for a single workout
 * Uses METs formula: Calories = METs × weight(kg) × duration(hours)
 * Boxing moderate intensity: 9.0 METs
 */
export function calculateCalories(duration, weight = 70) {
  const BOXING_METS = 9.0
  const durationHours = duration / 3600
  return Math.round(BOXING_METS * weight * durationHours)
}

/**
 * Get total calories for all workouts
 */
export function getTotalCalories(workouts, weight = 70) {
  return workouts.reduce((total, workout) => {
    return total + calculateCalories(workout.duration, weight)
  }, 0)
}

/**
 * Helper: Get bucket key for date based on period
 */
function getBucketKey(date, period) {
  const year = date.getFullYear()
  const month = date.getMonth()
  const day = date.getDate()

  switch (period) {
    case 'W':
    case 'M':
      // Daily buckets for week and month
      return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    case '6M':
    case 'Y':
      // Weekly buckets for 6 months and year
      const weekStart = new Date(date)
      weekStart.setDate(date.getDate() - date.getDay()) // Start of week (Sunday)
      return `${weekStart.getFullYear()}-${String(weekStart.getMonth() + 1).padStart(2, '0')}-${String(weekStart.getDate()).padStart(2, '0')}`

    case 'Max':
      // Monthly buckets for all time
      return `${year}-${String(month + 1).padStart(2, '0')}`

    default:
      return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }
}

/**
 * Format date label for charts based on period
 */
export function formatDateLabel(dateString, period) {
  const date = new Date(dateString)

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const month = monthNames[date.getMonth()]
  const day = date.getDate()
  const year = date.getFullYear()
  const dayName = dayNames[date.getDay()]

  switch (period) {
    case 'W':
      return `${dayName} ${day}`

    case 'M':
      return `${month} ${day}`

    case '6M':
    case 'Y':
      return `${month} ${day}`

    case 'Max':
      return year === new Date().getFullYear() ? month : `${month} ${year % 100}`

    default:
      return `${month} ${day}`
  }
}

/**
 * Format number with comma separator
 */
export function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
