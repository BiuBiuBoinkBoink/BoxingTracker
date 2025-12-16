# Boxing Tracker

A comprehensive boxing workout timer and progress tracking application built with React, Express, and Prisma.

## Features

### Timer
- **Customizable Boxing Timer** with visual countdown
- **Range Sliders** for rounds, round time, and rest time
- **Timer Presets**: Pro boxing, Amateur, Training, Sparring
- **Warmup Period** with configurable duration
- **Advanced Audio Options**:
  - Vocal cues for round announcements
  - Louder round change beeps
  - End-of-round warning alerts
- **Real-time Calculations** of total workout time
- **Workout Notes** after completion

### Progress Tracking
- **Streak Counter** to track consecutive training days
- **Total Rounds** completed across all workouts
- **Interactive Calendar** showing workout days
- **Workout Log** with detailed history
- **Tap-to-View Details** for each workout
- Month-by-month navigation

### User Profile & Settings
- **Boxing Profile**:
  - Boxing level (Beginner to Pro)
  - Fitness level
  - Stance (Orthodox, Southpaw, Switch)
  - Weight tracking
  - Gender
- **App Personalization**:
  - Audio preferences
  - Notification settings
  - Custom timer configurations

## Tech Stack

### Frontend
- **React 18** with Hooks
- **Vite** for fast development
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for API calls

### Backend
- **Express.js** REST API
- **Prisma ORM** with SQLite
- **Node.js** runtime
- **CORS** enabled

### Database
- **SQLite** for development
- **Prisma Schema** with models for:
  - UserProfile
  - Workouts
  - TimerPresets
  - PersonalBests
  - AppSettings

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd BoxingTracker
```

2. Install dependencies:
```bash
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

3. Set up the database:
```bash
cd server
npx prisma migrate dev
npx prisma generate
cd ..
```

4. Configure environment (optional):
```bash
# Server runs on port 3001 by default
# Edit server/.env to change settings
```

### Running the Application

Start both client and server:
```bash
npm run dev
```

Or run them separately:
```bash
# Terminal 1 - Frontend
npm run dev:client

# Terminal 2 - Backend
npm run dev:server
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001

## Project Structure

```
boxing-tracker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   │   ├── Layout/   # Navigation and layout
│   │   │   ├── Progress/ # Calendar component
│   │   │   ├── Timer/    # Boxing timer
│   │   │   └── ui/       # UI components (Slider, Toggle)
│   │   ├── pages/        # Route pages
│   │   │   ├── HomePage.jsx
│   │   │   ├── EnhancedProgressPage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/                # Express backend
│   ├── src/
│   │   ├── controllers/  # Request handlers
│   │   ├── routes/       # API routes
│   │   └── server.js     # Express app
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   └── package.json
│
└── package.json          # Root scripts

```

## API Endpoints

### Workouts
- `GET /api/workouts` - Get all workouts
- `GET /api/workouts/:id` - Get workout by ID
- `POST /api/workouts` - Create new workout
- `PUT /api/workouts/:id` - Update workout
- `DELETE /api/workouts/:id` - Delete workout

### Profile
- `GET /api/profile` - Get user profile
- `POST /api/profile` - Update user profile

### Settings
- `GET /api/settings` - Get app settings
- `POST /api/settings` - Update app settings

## Database Schema

### Workout
- Rounds, round time, rest time
- Warmup duration
- Preset name
- Notes
- Timestamps

### UserProfile
- Boxing and fitness levels
- Stance preference
- Weight and gender
- Related workouts and personal bests

### AppSettings
- Audio preferences
- Notification settings
- Warning timers

## Scripts

- `npm run dev` - Start both client and server
- `npm run dev:client` - Start frontend only
- `npm run dev:server` - Start backend only
- `npm run install:all` - Install all dependencies

### Server Scripts
- `npm run dev` - Start with nodemon
- `npm run db:migrate` - Run Prisma migrations
- `npm run db:generate` - Generate Prisma client
- `npm run db:studio` - Open Prisma Studio

## Future Enhancements

- [ ] Personal bests tracking and display
- [ ] Advanced statistics and charts
- [ ] Exercise builder for custom workouts
- [ ] Strength & cardio training integration
- [ ] Export workout data to CSV
- [ ] Mobile app version
- [ ] User authentication
- [ ] Cloud data sync

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
