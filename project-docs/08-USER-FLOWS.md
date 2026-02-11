# User Flows

## Flow 1: First-Time User (Athlete)

### Entry Point: Homepage
```
1. User visits site
   ↓
2. Sees hero section
   - "Free Workout Schedule Builder"
   - [Create Schedule] button
   - [View Sample] button
   ↓
3. Clicks [Create Schedule]
   ↓
4. Modal appears: "New here?"
   - Option A: [Take Quick Tour]
   - Option B: [Start Fresh]
   - Option C: [Load Sample Schedule]
   ↓
5. User chooses "Load Sample"
   ↓
6. Sample "3-Day Beginner" schedule loaded
   ↓
7. User sees schedule builder
   - Day 1: 5 exercises
   - Day 2: 5 exercises
   - Day 3: 5 exercises
   ↓
8. User explores:
   - Clicks exercise → sees modal with GIF
   - Modifies sets/reps
   - Adds new exercise
   ↓
9. User clicks [Save Schedule]
   ↓
10. Schedule saved to localStorage
    ↓
11. User sees success message
    "Schedule saved! Ready to start your first workout?"
    ↓
12. Options:
    - [Start Workout Now]
    - [View My Schedules]
    - [Create Another]
```

**Duration:** 5-10 minutes
**Success Metric:** Schedule saved
**Drop-off Points:** 
- Step 2 (unclear value prop)
- Step 7 (confused by interface)

---

## Flow 2: Creating Schedule from Scratch
```
1. User clicks [+ Create New Schedule]
   ↓
2. Choose starting point:
   ○ Start from Scratch
   ○ Use Template
   ○ Import from Link
   ↓
3. User chooses "Start from Scratch"
   ↓
4. Enter details:
   - Schedule name: [My Custom Plan]
   - Number of days: [3] [4] [5] [6]
   - Split type: Custom
   ↓
5. Click [Continue to Day 1]
   ↓
6. Schedule Builder opens
   - Left: Exercise library
   - Right: Day 1 (empty)
   ↓
7. Add exercises:
   a. Browse categories (Chest, Back, etc.)
   b. Click exercise card
   c. Modal opens with details
   d. Click [+ Add to Day 1]
   e. Exercise appears in Day 1
   f. Repeat for 5-6 exercises
   ↓
8. Configure each exercise:
   - Click [Edit] on exercise
   - Set number of sets: [4]
   - Set reps: [12, 10, 8, 8]
   - Add notes (optional)
   - [Save]
   ↓
9. Move to Day 2:
   - Click [Day 2] tab
   - Repeat exercise addition
   ↓
10. Complete all days
    ↓
11. Click [Save Schedule]
    ↓
12. Schedule saved to library
    ↓
13. Options:
    - [Start Workout]
    - [Share]
    - [Export PDF]
    - [Back to Library]
```

**Duration:** 15-20 minutes
**Success Metric:** Complete schedule saved
**Drop-off Points:**
- Step 7 (too many exercises, overwhelmed)
- Step 8 (confused by configuration)

---

## Flow 3: Doing a Workout
```
1. User opens app
   ↓
2. Homepage shows:
   "Today's Workout: Day 2 - Legs"
   [▶ START WORKOUT]
   ↓
3. User clicks [START WORKOUT]
   ↓
4. Workout tracker opens:
   - Timer starts: 00:00:00
   - Shows Exercise 1/5
   - Exercise name: "Squats"
   - [View Demo] button
   ↓
5. User clicks [View Demo]
   - Modal shows GIF
   - Instructions visible
   - [Close]
   ↓
6. Enter Set 1 data:
   - Weight: [100] kg
   - Reps: [12]
   - Click [✓ Complete Set]
   ↓
7. Rest timer starts:
   - "REST: 2:00"
   - Progress bar counts down
   - [Skip Rest] [+30s]
   ↓
8. Rest completes:
   - Sound/vibration
   - "Ready for Set 2"
   ↓
9. Enter Set 2 data:
   - Weight: [100] kg (pre-filled)
   - Reps: [10]
   - [✓ Complete Set]
   ↓
10. Repeat for Sets 3 & 4
    ↓
11. Exercise complete
    - "Squats Complete! ✓"
    - [Next Exercise →]
    ↓
12. Repeat for all 5 exercises
    ↓
13. Workout complete screen:
    ━━━━━━━━━━━━━━━━━━━━━
    🎉 WORKOUT COMPLETE!
    ━━━━━━━━━━━━━━━━━━━━━
    Time: 52:34
    Exercises: 5
    Sets: 20
    Total Volume: 12,450 kg
    
    Quick Update:
    Body Weight: [  ] kg (optional)
    Energy: ○○○○○
    
    Notes: [Great workout!]
    
    [Save & Finish]
    ↓
14. Workout saved to history
    ↓
15. Success screen:
    "Workout saved! 💪
     You've completed 3 workouts this week.
     Keep it up!"
    
    [View Progress] [Done]
```

**Duration:** 45-60 minutes
**Success Metric:** Workout completed and saved
**Drop-off Points:**
- Step 6 (accidentally closes app)
- Step 10 (workout interrupted)

---

## Flow 4: Trainer Creating & Sharing Schedule
```
1. Trainer opens app
   ↓
2. First-time setup:
   "Are you a trainer?"
   [Yes] [No]
   ↓
3. Trainer clicks [Yes]
   ↓
4. Setup gym branding:
   "Add Your Gym Details"
   - Upload logo
   - Gym name: [Fitness Pro]
   - Phone: [+123456789]
   - Address: [123 Main St]
   [Save]
   ↓
5. Create schedule for client:
   - Name: "Beginner Program - John"
   - 3 days
   - Add exercises to each day
   [Save Schedule]
   ↓
6. Click [Share]
   ↓
7. Share options modal:
   ☑ Include gym branding
   
   Generated Link:
   https://gymschedule.com/?s=N4Igh...
   
   [Copy Link]
   [Share WhatsApp]
   [Share Email]
   ↓
8. Trainer clicks [Share WhatsApp]
   ↓
9. WhatsApp opens:
   "Hi John! Here's your custom workout plan.
   
   https://gymschedule.com/?s=N4Igh...
   
   Let me know if you have questions!"
   
   [Send]
   ↓
10. Client receives link
    ↓
11. Client clicks link
    ↓
12. Browser opens with schedule:
    "Beginner Program - John
     From: Fitness Pro
     
     This schedule has been shared with you!
     
     [Save to My Library]
     [Start Using]
     [View Schedule]"
    ↓
13. Client clicks [Save to My Library]
    ↓
14. Schedule saved to client's app
    ↓
15. Client can now:
    - Use schedule for workouts
    - Track progress
    - Export with gym branding
```

**Duration:** 10-15 minutes
**Success Metric:** Client receives and saves schedule
**Drop-off Points:**
- Step 4 (skips branding setup)
- Step 13 (client doesn't save, just views)

---

## Flow 5: Tracking Body Weight
```
1. User opens app
   ↓
2. Sees weight widget on homepage:
   "💪 75.5 kg
    ↓ -0.5 kg this week
    [Update]"
   ↓
3. User clicks [Update]
   ↓
4. Quick update modal:
   ┌─────────────────────┐
   │ Update Weight       │
   ├─────────────────────┤
   │ Current: 75.5 kg    │
   │ Last: 76 kg (Feb 8) │
   │                     │
   │ New Weight:         │
   │ [75.0] kg           │
   │                     │
   │ Date: [Today ▼]     │
   │                     │
   │ Notes (optional):   │
   │ [Morning weigh-in]  │
   │                     │
   │ [Cancel] [Save]     │
   └─────────────────────┘
   ↓
5. User enters: 75.0 kg
   ↓
6. Clicks [Save]
   ↓
7. Weight saved
   ↓
8. Success message:
   "Weight updated! ✓
    -0.5 kg since last week
    
    You're on track to reach your goal! 💪"
   ↓
9. Updated display:
   "💪 75.0 kg
    ↓ -1.0 kg this month
    [View Chart]"
   ↓
10. User clicks [View Chart]
    ↓
11. Chart page opens:
    - Line chart (30 days)
    - Weight trend
    - Goal indicator
    - Statistics:
      * Starting: 78 kg
      * Current: 75 kg
      * Change: -3 kg (-3.8%)
      * Avg weekly: -0.75 kg
      * Goal: 72 kg by Mar 31
      * Progress: 60% complete
```

**Duration:** 2-3 minutes
**Success Metric:** Weight logged
**Frequency:** Weekly

---

## Flow 6: Viewing Progress & PRs
```
1. User clicks [Progress] tab
   ↓
2. Progress dashboard loads:
   
   ┌─────────────────────────┐
   │ 📊 This Month           │
   ├─────────────────────────┤
   │ Workouts: 12            │
   │ Avg per week: 3         │
   │ Total volume: 145,000kg │
   │ Weight: -2.5 kg         │
   └─────────────────────────┘
   
   ┌─────────────────────────┐
   │ 🏆 Personal Records     │
   ├─────────────────────────┤
   │ Bench Press             │
   │ 80kg × 8 reps ⭐ NEW!   │
   │                         │
   │ Squat                   │
   │ 120kg × 6 reps          │
   │                         │
   │ [View All PRs]          │
   └─────────────────────────┘
   
   ┌─────────────────────────┐
   │ 📈 Weight Trend         │
   │ [Chart visualization]   │
   └─────────────────────────┘
   ↓
3. User clicks [View All PRs]
   ↓
4. PR list page:
   - All exercises with records
   - Sort by: Recent, Weight, Date
   - Filter by: Muscle group
   ↓
5. User clicks exercise (e.g., "Bench Press")
   ↓
6. Exercise history:
   - Chart of weight over time
   - All sets logged for this exercise
   - PR highlighted
   - Statistics:
     * Best: 80kg × 8
     * Recent: 75kg × 10
     * 1RM: 100kg (calculated)
     * Total volume: 12,450kg
```

**Duration:** 5 minutes
**Success Metric:** User views progress
**Frequency:** Weekly

---

## Flow 7: Exporting to PDF
```
1. User has schedule open
   ↓
2. Clicks [Export PDF]
   ↓
3. PDF options modal:
   ┌─────────────────────────┐
   │ Export to PDF           │
   ├─────────────────────────┤
   │ ☑ Include gym branding  │
   │ ☑ Include exercise GIFs │
   │ ☑ Include instructions  │
   │                         │
   │ Layout:                 │
   │ ○ Compact               │
   │ ● Detailed              │
   │                         │
   │ [Preview] [Download]    │
   └─────────────────────────┘
   ↓
4. User clicks [Download]
   ↓
5. PDF generates (client-side)
   - jsPDF library
   - Renders schedule
   - Adds gym logo
   - Formats nicely
   ↓
6. Browser downloads:
   "beginner-full-body-2025-02-10.pdf"
   ↓
7. Success message:
   "PDF downloaded! ✓
    
    [Open File] [Download Again]"
   ↓
8. User opens PDF:
   - Professional layout
   - Gym logo at top
   - All exercises listed
   - Sets/reps clearly shown
   - Can print or share
```

**Duration:** 30 seconds
**Success Metric:** PDF downloaded
**Use Case:** Print for gym, save for records

---

## Error Handling Flows

### Storage Full Error
```
1. User logs workout
   ↓
2. localStorage.setItem() throws QuotaExceededError
   ↓
3. App catches error
   ↓
4. Auto-cleanup triggered:
   - Find oldest workout (31+ days)
   - Delete it
   - Retry save
   ↓
5. If still fails:
   - Delete next oldest
   - Retry
   ↓
6. If 10 deletions and still fails:
   - Show error:
     "Storage full! Please:
      • Delete old schedules
      • Export old workouts
      • Clear some data"
   - [Export Data] [Manage Storage]
   ↓
7. User clicks [Export Data]
   ↓
8. All data exported to JSON
   ↓
9. User can clear old data
   ↓
10. Save retry successful
```

### Lost Internet During Workout
```
1. User is mid-workout
   ↓
2. Internet connection lost
   ↓
3. App continues normally
   (All data in localStorage)
   ↓
4. User completes workout
   ↓
5. Workout saved locally
   ↓
6. User sees:
   "Workout saved locally ✓
    (Will sync when online)"
   ↓
7. Internet restored
   ↓
8. If backend available:
   - Auto-sync to cloud
   - "Synced! ✓"
```

### Accidentally Closed Browser
```
1. User is logging Set 2
   ↓
2. Browser accidentally closed
   ↓
3. Data auto-saved (debounced)
   ↓
4. User reopens app
   ↓
5. App detects incomplete workout:
   "You have an unfinished workout.
    
    Started: 15 minutes ago
    Last exercise: Squats (Set 2/4)
    
    [Resume Workout] [Discard]"
   ↓
6. User clicks [Resume]
   ↓
7. Workout state restored:
   - Timer continues from saved time
   - Current exercise loaded
   - All logged sets preserved
   ↓
8. User continues workout
```

---

## Conversion Flows

### Free User → Regular User
```
Day 1:
- Creates first schedule
- Saves to library

Day 3:
- Completes first workout
- Sees progress tracking

Day 7:
- Has 3 workouts logged
- Sees week summary
- Motivation builds

Day 14:
- Regular user
- Using 2-3x per week
- Sharing with friends

Day 30:
- Power user
- Multiple schedules
- Tracking body metrics
- Viewing progress charts
```

### Casual Visitor → Engaged User
```
First Visit (0 min):
- Lands on homepage
- Sees value prop
- Clicks [View Sample]

5 Minutes:
- Explores sample schedule
- Sees exercise demos
- Impressed by quality

10 Minutes:
- Creates own schedule
- Saves to library
- Bookmarks site

Next Day:
- Returns to start workout
- Completes first session
- Hooked on tracking

Week 1:
- 3 workouts completed
- Seeing progress
- Shares with friend

Month 1:
- Regular user
- Checks progress weekly
- Engaged with app
```

---

## Success Metrics per Flow

| Flow | Success Metric | Target Rate |
|------|----------------|-------------|
| First-time user | Schedule created | 60% |
| Create from scratch | Complete schedule saved | 70% |
| Do workout | Workout completed | 85% |
| Trainer sharing | Client saves schedule | 75% |
| Weight tracking | Weight logged | 90% |
| View progress | Session > 2 min | 80% |
| Export PDF | PDF downloaded | 95% |

---

## Drop-off Analysis

### Where Users Leave:

1. **Homepage** (40% bounce)
   - Unclear value prop
   - No sample visible
   - Fix: Auto-load sample

2. **Schedule builder** (20% drop)
   - Too complex
   - Overwhelmed by options
   - Fix: Guided tour, templates

3. **Mid-workout** (10% drop)
   - Interruption
   - Phone locked
   - Fix: Auto-save, wake lock

4. **After first workout** (30% don't return)
   - No immediate value seen
   - Forgot about app
   - Fix: Progress summary, PWA install

---

## Optimization Priorities

1. **Reduce first-time friction**
   - Load sample schedule
   - Quick tour
   - Clear CTAs

2. **Improve workout experience**
   - Auto-save everything
   - Wake lock
   - Easy resume

3. **Show value quickly**
   - Progress after workout 1
   - PRs highlighted
   - Visual charts

4. **Increase retention**
   - PWA install prompt
   - Workout reminders
   - Weekly summary emails