# UI Components Library

## Layout Components

### Header
**File:** `components/layout/Header.jsx`

**Props:**
```typescript
interface HeaderProps {
  showNav?: boolean;
  transparent?: boolean;
}
```

**Usage:**
```jsx
<Header showNav={true} transparent={false} />
```

**Features:**
- Logo/branding
- Navigation links
- Mobile hamburger menu
- User profile (future)
- Settings access

---

### Navigation
**File:** `components/layout/Navigation.jsx`

**Structure:**
```
Desktop: Horizontal nav bar
Mobile: Bottom tab bar or hamburger menu
```

**Links:**
- Workout
- Progress
- Body Metrics
- Library
- Settings

---

## Schedule Components

### ScheduleBuilder
**File:** `components/schedule/ScheduleBuilder.jsx`

**Props:**
```typescript
interface ScheduleBuilderProps {
  schedule?: Schedule;
  onSave: (schedule: Schedule) => void;
}
```

**Features:**
- Add/remove days
- Drag and drop exercises
- Reorder exercises
- Configure sets/reps
- Save draft

**State:**
```javascript
{
  scheduleName: string,
  days: {
    day1: Exercise[],
    day2: Exercise[]
  },
  hasChanges: boolean
}
```

---

### ScheduleCard
**File:** `components/schedule/ScheduleCard.jsx`

**Props:**
```typescript
interface ScheduleCardProps {
  schedule: Schedule;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onShare: (id: string) => void;
}
```

**Layout:**
```
┌─────────────────────────┐
│ Schedule Name           │
│ From: Gym Name          │
│ 3 days • 15 exercises   │
│ Last used: 2 days ago   │
│ [Start] [Edit] [•••]    │
└─────────────────────────┘
```

---

## Exercise Components

### ExerciseLibrary
**File:** `components/exercise/ExerciseLibrary.jsx`

**Props:**
```typescript
interface ExerciseLibraryProps {
  onSelect: (exercise: Exercise) => void;
  selectedDay?: string;
}
```

**Features:**
- Search bar
- Category filters
- Exercise cards
- Bottom sheet on mobile
- Lazy loading

**Filters:**
- All
- Chest
- Back
- Legs
- Arms
- Shoulders
- Core

---

### ExerciseCard
**File:** `components/exercise/ExerciseCard.jsx`

**Props:**
```typescript
interface ExerciseCardProps {
  exercise: Exercise;
  onSelect: (exercise: Exercise) => void;
  compact?: boolean;
}
```

**Layout:**
```
┌─────────────────┐
│ [Thumbnail]     │
│ Exercise Name   │
│ 💪 Biceps       │
│ 🔰 Beginner     │
│ [+ Add]         │
└─────────────────┘
```

---

### ExerciseModal
**File:** `components/exercise/ExerciseModal.jsx`

**Props:**
```typescript
interface ExerciseModalProps {
  exercise: Exercise;
  isOpen: boolean;
  onClose: () => void;
  onAddToDay: (day: string) => void;
}
```

**Sections:**
1. GIF demonstration
2. Muscle map
3. Instructions
4. Tips
5. Common mistakes
6. Add to day buttons

**Mobile:** Full screen bottom sheet
**Desktop:** Centered modal

---

## Workout Components

### WorkoutTracker
**File:** `components/workout/WorkoutTracker.jsx`

**Props:**
```typescript
interface WorkoutTrackerProps {
  schedule: Schedule;
  day: string;
  onComplete: (workout: Workout) => void;
}
```

**Features:**
- Total timer
- Exercise progress indicator
- Current exercise display
- Set logging
- Rest timer
- Skip/complete actions
- Workout summary

**State:**
```javascript
{
  currentExerciseIndex: number,
  currentSetIndex: number,
  completedSets: Set[],
  startTime: Date,
  isResting: boolean,
  restTimeRemaining: number
}
```

---

### WorkoutTimer
**File:** `components/workout/WorkoutTimer.jsx`

**Props:**
```typescript
interface WorkoutTimerProps {
  startTime: Date;
  isPaused?: boolean;
}
```

**Display:**
```
⏱️ 00:45:23
```

**Features:**
- Count up timer
- Pause/resume
- Background persistence
- Display in header

---

### RestTimer
**File:** `components/workout/RestTimer.jsx`

**Props:**
```typescript
interface RestTimerProps {
  duration: number; // seconds
  onComplete: () => void;
  onSkip: () => void;
}
```

**Display:**
```
REST: 1:30
████████████░░░░░░
[Skip Rest] [+30s]
```

**Features:**
- Countdown timer
- Visual progress
- Sound/vibration on complete
- Skip option
- Add time option

---

### SetLogger
**File:** `components/workout/SetLogger.jsx`

**Props:**
```typescript
interface SetLoggerProps {
  exercise: Exercise;
  setNumber: number;
  targetReps: number;
  lastWeight?: number;
  onComplete: (set: Set) => void;
}
```

**Layout:**
```
SET 1 OF 4: 12 REPS
Last time: 60 kg

Weight (kg): [60]
Reps: [12]

[✓ Complete Set]
[Skip Set]
```

---

## Progress Components

### WorkoutHistory
**File:** `components/progress/WorkoutHistory.jsx`

**Props:**
```typescript
interface WorkoutHistoryProps {
  workouts: Workout[];
  onSelectWorkout: (id: string) => void;
}
```

**Views:**
- Calendar view
- List view
- Chart view

**Features:**
- Filter by date range
- Filter by schedule
- Search exercises

---

### ProgressChart
**File:** `components/progress/ProgressChart.jsx`

**Props:**
```typescript
interface ProgressChartProps {
  data: ChartData[];
  type: 'line' | 'bar';
  metric: 'weight' | 'volume' | 'frequency';
}
```

**Chart Types:**
- Line chart (weight over time)
- Bar chart (weekly volume)
- Scatter plot (exercise PRs)

**Library:** Chart.js or Recharts

---

### PersonalRecords
**File:** `components/progress/PersonalRecords.jsx`

**Layout:**
```
┌─────────────────────────────┐
│ 🏆 Personal Records         │
├─────────────────────────────┤
│ Bench Press                 │
│ 80 kg × 8 reps              │
│ Feb 10, 2025                │
├─────────────────────────────┤
│ Squat                       │
│ 120 kg × 6 reps             │
│ Feb 8, 2025                 │
└─────────────────────────────┘
```

---

## Body Metrics Components

### WeightTracker
**File:** `components/body-metrics/WeightTracker.jsx`

**Features:**
- Quick update modal
- Weight history list
- Trend chart
- Goal progress

**Quick Update:**
```
Current: 75.5 kg
New Weight: [75.0] kg
Date: [Today ▼]
[Save]
```

---

### WeightChart
**File:** `components/body-metrics/WeightChart.jsx`

**Props:**
```typescript
interface WeightChartProps {
  data: WeightEntry[];
  showGoal?: boolean;
  timeRange: '7d' | '30d' | '90d' | 'all';
}
```

**Features:**
- Line chart
- Goal line overlay
- Trend line
- Zoom controls

---

## UI Primitives

### Button
**File:** `components/ui/Button.jsx`

**Variants:**
```typescript
type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';
```

**Usage:**
```jsx
<Button variant="primary" size="lg" onClick={handleClick}>
  Save Schedule
</Button>
```

---

### Modal
**File:** `components/ui/Modal.jsx`

**Props:**
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
}
```

**Desktop:** Centered overlay
**Mobile:** Full screen or bottom sheet

---

### BottomSheet
**File:** `components/ui/BottomSheet.jsx`

**Mobile-specific component**

**Features:**
- Slides up from bottom
- Drag to close
- Backdrop dimming
- Keyboard safe area

---

### Input
**File:** `components/ui/Input.jsx`

**Types:**
- Text
- Number
- Email
- Tel
- Search

**Props:**
```typescript
interface InputProps {
  type: string;
  value: string | number;
  onChange: (value: any) => void;
  placeholder?: string;
  error?: string;
  label?: string;
}
```

---

### Card
**File:** `components/ui/Card.jsx`

**Usage:**
```jsx
<Card>
  <Card.Header>Title</Card.Header>
  <Card.Content>Content here</Card.Content>
  <Card.Footer>Footer</Card.Footer>
</Card>
```

---

## Component Checklist

### Accessibility
- [ ] Keyboard navigable
- [ ] ARIA labels
- [ ] Focus management
- [ ] Screen reader tested
- [ ] Color contrast (WCAG AA)

### Responsive
- [ ] Mobile layout (< 768px)
- [ ] Tablet layout (768px - 1024px)
- [ ] Desktop layout (> 1024px)
- [ ] Touch targets (44px+)

### Performance
- [ ] Lazy loaded if appropriate
- [ ] Memoized expensive renders
- [ ] Virtualized long lists
- [ ] Debounced inputs

### Testing
- [ ] Unit tests
- [ ] Integration tests
- [ ] Visual regression tests
- [ ] Accessibility tests