# Gym Schedule Builder

Free, offline-first workout schedule builder and tracker for gym-goers, trainers, and athletes.

## Overview

**Problem:** People need an easy way to create workout schedules and track their progress without paying for expensive apps or creating accounts.

**Solution:** Free web app that works offline, stores data locally, and allows sharing/exporting.

## Features

### Core Features (MVP)
- ✅ Create workout schedules from scratch
- ✅ Browse 30+ exercises with GIF demonstrations
- ✅ Track workouts with built-in timer
- ✅ Log weights and reps per set
- ✅ Save multiple schedules
- ✅ Share schedules via URL
- ✅ Export to PDF with gym branding
- ✅ 100% offline capable

### Future Features
- Body weight tracking
- Progress charts
- Workout templates
- Cloud sync (with backend)

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Storage:** localStorage (Phase 1), API (Phase 2)
- **PDF:** jsPDF
- **Compression:** LZ-String
- **Hosting:** Vercel (free tier)

## Architecture
```
Frontend (Next.js)
    ↓
Service Layer (Business Logic)
    ↓
Storage Provider (localStorage)
```

**Key Decision:** Service layer abstracts storage, making it easy to swap localStorage for API later.

## Project Structure
```
/src
  /app              # Next.js pages
  /components       # React components
  /services         # Business logic
  /lib              # Utilities
  /data             # Static JSON files
/public
  /exercises        # Exercise GIFs & images
/content
  /blog             # Markdown blog posts
```

## Getting Started

### Prerequisites
```bash
Node.js 18+
npm or yarn
```

### Installation
```bash
# Clone repository
git clone <repo-url>
cd gym-schedule-builder

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Environment Variables
```bash
# .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Development Workflow

### Phase 1: MVP (6 weeks)
1. Week 1: Setup + UI components
2. Week 2: Exercise library + Schedule builder
3. Week 3: Storage + Services
4. Week 4: Workout tracking
5. Week 5: Sharing + Export
6. Week 6: Polish + Testing

### Phase 2: Enhancement (6 weeks)
7. Body metrics
8. Templates
9. Advanced charts
10. Blog content + SEO

### Phase 3: Backend (12 weeks)
11. API development
12. User accounts
13. Premium features

## Key Decisions

1. **Offline-first:** Works without internet
2. **No signup:** Use immediately
3. **localStorage:** Free, fast, private
4. **Static site:** SEO-friendly, free hosting
5. **Service layer:** Easy to add backend later

## Success Metrics

**MVP Launch:**
- 100 schedules created
- 50 workouts tracked
- 0 critical bugs

**Month 3:**
- 1,000 active users
- $200/month AdSense revenue

**Month 12:**
- 10,000 active users
- $2,000/month revenue

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
- [REQUIREMENTS.md](./REQUIREMENTS.md) - Feature requirements
- [FOLDER-STRUCTURE.md](./FOLDER-STRUCTURE.md) - File organization
- [DATA-STRUCTURES.md](./DATA-STRUCTURES.md) - JSON schemas
- [TASK-BREAKDOWN.md](./TASK-BREAKDOWN.md) - Development tasks

## License

MIT

## Contact

[Your contact info]