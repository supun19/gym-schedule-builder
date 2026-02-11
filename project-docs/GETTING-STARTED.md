# Getting Started Guide

## Quick Start (5 minutes)

### 1. Clone & Install
```bash
git clone <repo-url>
cd gym-schedule-builder
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Verify Setup
You should see:
- Homepage with "Create Schedule" button
- No errors in console
- Page loads in < 2 seconds

---

## Project Setup Details

### Required Tools
```bash
# Check versions
node --version   # Should be 18+
npm --version    # Should be 9+
git --version    # Any recent version
```

### Dependencies
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "tailwindcss": "^3.3.0",
    "gray-matter": "^4.0.3",
    "remark": "^15.0.1",
    "remark-html": "^16.0.1",
    "lz-string": "^1.5.0",
    "jspdf": "^2.5.1",
    "jspdf-autotable": "^3.8.2"
  }
}
```

---

## File Structure Overview

### Key Directories
```
/src/app
  page.js              ← Homepage
  layout.js            ← Root layout
  /create-schedule     ← Schedule builder page
  /workout             ← Workout tracker page
  /progress            ← Progress tracking page
  /blog                ← Blog pages
```
```
/src/components
  /layout              ← Header, Footer, Nav
  /schedule            ← Schedule builder components
  /exercise            ← Exercise library components
  /workout             ← Workout tracking components
  /ui                  ← Reusable UI components
```
```
/src/services
  schedule.service.js  ← Schedule business logic
  workout.service.js   ← Workout business logic
  /storage
    /providers
      localStorage.provider.js  ← Current storage
      api.provider.js           ← Future (empty now)
    storage.config.js           ← Switch between providers
```
```
/src/data
  /exercises
    exercises.json     ← Exercise library (30+ exercises)
    muscles.json       ← Muscle group definitions
```
```
/public
  /exercises
    /images
      /bench-press
        demo.gif       ← Exercise demonstration
        thumbnail.jpg  ← Small preview
```

---

## First Steps

### Step 1: Create Basic Pages
```bash
# Already exist in template:
/src/app/page.js                  # Homepage
/src/app/create-schedule/page.js  # Schedule builder
/src/app/workout/page.js          # Workout tracker
```

### Step 2: Add Exercise Data

Create `/src/data/exercises/exercises.json`:
```json
{
  "exercises": [
    {
      "id": "ex001",
      "name": "Bench Press",
      "category": "chest",
      "muscles": {
        "primary": ["pectoralis_major"],
        "secondary": ["triceps", "anterior_deltoid"]
      },
      "defaultSets": 4,
      "defaultReps": [12, 10, 8, 8]
    }
  ]
}
```

### Step 3: Create First Component

Create `/src/components/ui/Button.jsx`:
```jsx
export default function Button({ children, onClick, variant = 'primary' }) {
  const styles = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300'
  };
  
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg ${styles[variant]}`}
    >
      {children}
    </button>
  );
}
```

### Step 4: Create First Service

Create `/src/services/schedule.service.js`:
```javascript
import { storage } from './storage/storage.config';

export const scheduleService = {
  async create(scheduleData) {
    const schedule = {
      id: `schedule_${Date.now()}`,
      ...scheduleData,
      createdAt: new Date().toISOString()
    };
    
    return await storage.saveSchedule(schedule);
  },
  
  async getAll() {
    return await storage.getAllSchedules();
  }
};
```

---

## Development Commands
```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Custom scripts (add to package.json)
npm run export       # Export static site
npm run analyze      # Analyze bundle size
```

---

## Environment Setup

### Create .env.local
```bash
# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Google Analytics (optional, for later)
NEXT_PUBLIC_GA_ID=

# API URL (for future backend)
NEXT_PUBLIC_API_URL=
```

### Configure next.config.js
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Static export
  images: {
    unoptimized: true // For static export
  }
}

module.exports = nextConfig
```

---

## Development Workflow

### Daily Workflow
```
1. Pull latest changes
   git pull origin main

2. Create feature branch
   git checkout -b feature/schedule-builder

3. Make changes
   - Edit files
   - Test in browser
   - Check console for errors

4. Commit changes
   git add .
   git commit -m "Add schedule builder component"

5. Push to repository
   git push origin feature/schedule-builder

6. Create pull request (if team)
```

### Testing Checklist
```
Before committing:
□ No console errors
□ Mobile responsive (test on small screen)
□ Works offline (disconnect internet)
□ localStorage saves correctly
□ No broken links
□ Fast page load
```

---

## Common Issues & Solutions

### Issue: Module not found
```bash
# Solution: Install dependencies
npm install
```

### Issue: Port 3000 already in use
```bash
# Solution: Use different port
PORT=3001 npm run dev
```

### Issue: Changes not showing
```bash
# Solution: Clear Next.js cache
rm -rf .next
npm run dev
```

### Issue: localStorage not persisting
```javascript
// Solution: Check browser settings
// Incognito mode doesn't persist localStorage
// Make sure not in private browsing
```

---

## Next Steps

1. **Read ARCHITECTURE.md**
   - Understand system design
   - Learn service layer pattern

2. **Read TASK-BREAKDOWN.md**
   - See development timeline
   - Pick first task to work on

3. **Start coding!**
   - Begin with Week 1 tasks
   - Follow component structure
   - Test frequently

---

## Getting Help

### Documentation
- Next.js Docs: https://nextjs.org/docs
- React Docs: https://react.dev
- Tailwind Docs: https://tailwindcss.com/docs

### Community
- GitHub Issues: Report bugs
- Discord: [Your server]
- Email: [Your email]

---

## Deployment

### Deploy to Vercel (Free)
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Production deployment
vercel --prod
```

### Environment Variables on Vercel
1. Go to project settings
2. Add environment variables
3. Redeploy

---

## Success Checklist

### Week 1 Complete When:
□ Project runs locally
□ No console errors
□ Basic UI components work
□ Can navigate between pages
□ Tailwind CSS working

### MVP Complete When:
□ Can create schedules
□ Can add exercises
□ Can track workouts
□ Can share via URL
□ Can export to PDF
□ Works on mobile
□ Fast loading

### Ready to Launch When:
□ All features working
□ No critical bugs
□ Mobile tested
□ Performance optimized
□ SEO basics done
□ Analytics installed