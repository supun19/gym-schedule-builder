# Complete Folder Structure
```
gym-schedule-builder/
├── .next/                      # Next.js build output (auto-generated)
├── node_modules/               # Dependencies (auto-generated)
├── public/                     # Static assets
│   ├── exercises/
│   │   ├── images/
│   │   │   ├── bench-press/
│   │   │   │   ├── demo.gif
│   │   │   │   ├── thumbnail.jpg
│   │   │   │   └── muscles.svg
│   │   │   ├── squats/
│   │   │   ├── barbell-curl/
│   │   │   └── ... (30+ exercises)
│   │   └── muscle-maps/
│   │       ├── body-outline.png
│   │       ├── biceps-primary.png
│   │       └── ...
│   ├── icons/
│   │   ├── icon-192.png
│   │   ├── icon-512.png
│   │   └── favicon.ico
│   ├── og-image.jpg            # Open Graph image
│   ├── manifest.json           # PWA manifest
│   ├── robots.txt
│   └── sitemap.xml
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.js           # Root layout
│   │   ├── page.js             # Homepage
│   │   ├── globals.css         # Global styles
│   │   │
│   │   ├── create-schedule/
│   │   │   └── page.js         # Schedule builder
│   │   │
│   │   ├── workout/
│   │   │   └── page.js         # Workout tracker
│   │   │
│   │   ├── progress/
│   │   │   └── page.js         # Progress tracking
│   │   │
│   │   ├── body-metrics/
│   │   │   └── page.js         # Body metrics tracking
│   │   │
│   │   ├── library/
│   │   │   └── page.js         # Schedule library
│   │   │
│   │   ├── blog/
│   │   │   ├── page.js         # Blog homepage
│   │   │   └── [slug]/
│   │   │       └── page.js     # Individual post
│   │   │
│   │   └── settings/
│   │       └── page.js         # App settings
│   │
│   ├── components/             # React components
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navigation.jsx
│   │   │   └── MobileNav.jsx
│   │   │
│   │   ├── schedule/
│   │   │   ├── ScheduleBuilder.jsx
│   │   │   ├── ScheduleCard.jsx
│   │   │   ├── ScheduleList.jsx
│   │   │   ├── DayEditor.jsx
│   │   │   └── ShareSchedule.jsx
│   │   │
│   │   ├── exercise/
│   │   │   ├── ExerciseLibrary.jsx
│   │   │   ├── ExerciseCard.jsx
│   │   │   ├── ExerciseModal.jsx
│   │   │   ├── ExerciseGif.jsx
│   │   │   ├── MuscleMap.jsx
│   │   │   ├── CategoryFilter.jsx
│   │   │   └── SearchBar.jsx
│   │   │
│   │   ├── workout/
│   │   │   ├── WorkoutTracker.jsx
│   │   │   ├── WorkoutTimer.jsx
│   │   │   ├── RestTimer.jsx
│   │   │   ├── SetLogger.jsx
│   │   │   ├── ExerciseProgress.jsx
│   │   │   └── WorkoutSummary.jsx
│   │   │
│   │   ├── progress/
│   │   │   ├── WorkoutHistory.jsx
│   │   │   ├── PersonalRecords.jsx
│   │   │   ├── ProgressChart.jsx
│   │   │   ├── CalendarView.jsx
│   │   │   └── StatsCard.jsx
│   │   │
│   │   ├── body-metrics/
│   │   │   ├── WeightTracker.jsx
│   │   │   ├── WeightChart.jsx
│   │   │   ├── BodyMeasurements.jsx
│   │   │   ├── GoalProgress.jsx
│   │   │   └── QuickUpdate.jsx
│   │   │
│   │   ├── branding/
│   │   │   ├── GymSettings.jsx
│   │   │   ├── LogoUpload.jsx
│   │   │   └── BrandingPreview.jsx
│   │   │
│   │   ├── export/
│   │   │   ├── PDFExport.jsx
│   │   │   ├── DataExport.jsx
│   │   │   └── ShareButtons.jsx
│   │   │
│   │   ├── blog/
│   │   │   ├── PostCard.jsx
│   │   │   ├── PostContent.jsx
│   │   │   ├── TableOfContents.jsx
│   │   │   └── RelatedPosts.jsx
│   │   │
│   │   ├── ui/                 # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── BottomSheet.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Tooltip.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   │
│   │   └── common/
│   │       ├── ErrorBoundary.jsx
│   │       ├── SEOHead.jsx
│   │       └── Analytics.jsx
│   │
│   ├── services/               # Business logic
│   │   ├── storage/
│   │   │   ├── providers/
│   │   │   │   ├── localStorage.provider.js
│   │   │   │   ├── api.provider.js (future)
│   │   │   │   └── hybrid.provider.js (future)
│   │   │   └── storage.config.js
│   │   │
│   │   ├── schedule.service.js
│   │   ├── workout.service.js
│   │   ├── exercise.service.js
│   │   ├── bodyMetrics.service.js
│   │   ├── analytics.service.js
│   │   └── sync.service.js (future)
│   │
│   ├── lib/                    # Utilities
│   │   ├── blog/
│   │   │   ├── markdown.js
│   │   │   └── posts.js
│   │   │
│   │   ├── compression/
│   │   │   ├── scheduleSharing.js
│   │   │   └── imageCompression.js
│   │   │
│   │   ├── pdf/
│   │   │   └── generator.js
│   │   │
│   │   ├── utils/
│   │   │   ├── date.js
│   │   │   ├── calculations.js
│   │   │   ├── validation.js
│   │   │   └── formatting.js
│   │   │
│   │   └── hooks/
│   │       ├── useLocalStorage.js
│   │       ├── useTimer.js
│   │       ├── useDebounce.js
│   │       └── useMediaQuery.js
│   │
│   ├── data/                   # Static data
│   │   ├── exercises/
│   │   │   ├── exercises.json
│   │   │   ├── muscles.json
│   │   │   └── equipment.json
│   │   │
│   │   └── templates/
│   │       ├── beginner-3day.json
│   │       ├── upper-lower-4day.json
│   │       └── ppl-6day.json
│   │
│   ├── types/                  # TypeScript definitions (if using TS)
│   │   ├── schedule.types.ts
│   │   ├── workout.types.ts
│   │   └── exercise.types.ts
│   │
│   └── styles/                 # Additional styles
│       └── components.css
│
├── content/                    # Markdown content
│   └── blog/
│       ├── how-to-create-workout-schedule/
│       │   ├── index.md
│       │   └── cover.jpg
│       ├── beginner-workout-plan/
│       ├── push-pull-legs-guide/
│       └── ... (10-20 posts)
│
├── docs/                       # Documentation
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── CONTRIBUTING.md
│
├── .env.local                  # Environment variables
├── .env.example                # Example env file
├── .gitignore
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── package.json
├── package-lock.json
└── README.md
```

## Key Directories Explained

### `/public`
- Static assets served directly
- Images, icons, fonts
- Never bundled by webpack
- Accessible via `/path/to/file`

### `/src/app`
- Next.js 14+ App Router
- File-based routing
- Each folder = route
- `page.js` = page component
- `layout.js` = shared layout

### `/src/components`
- Reusable React components
- Organized by feature
- Shared UI in `/ui`
- Layout components in `/layout`

### `/src/services`
- Business logic layer
- Data access abstraction
- Service classes
- API-ready architecture

### `/src/lib`
- Utility functions
- Custom hooks
- Helper functions
- No UI components

### `/src/data`
- Static JSON data
- Exercise library
- Templates
- Configuration

### `/content`
- Markdown blog posts
- Each post in own folder
- Images with posts
- Processed by lib/blog