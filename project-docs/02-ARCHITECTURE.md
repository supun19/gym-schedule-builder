# System Architecture

## Current Architecture (Phase 1 - Static)
```
┌─────────────────────────────────────────┐
│           User Browser                  │
│  ┌─────────────────────────────────┐   │
│  │     Next.js Frontend            │   │
│  │  (Static Site Generation)       │   │
│  └─────────────────────────────────┘   │
│              ↓↑                         │
│  ┌─────────────────────────────────┐   │
│  │    Service Layer                │   │
│  │  (Business Logic)               │   │
│  └─────────────────────────────────┘   │
│              ↓↑                         │
│  ┌─────────────────────────────────┐   │
│  │   Storage Provider              │   │
│  │   (localStorage)                │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## Future Architecture (Phase 2 - With Backend)
```
┌────────────────┐         ┌────────────────┐
│   Frontend     │◄───────►│   API Gateway  │
│   (Next.js)    │   HTTPS │   (Node.js)    │
└────────────────┘         └────────────────┘
        ↕                           ↕
┌────────────────┐         ┌────────────────┐
│  localStorage  │         │   Database     │
│  (Offline)     │         │   (PostgreSQL) │
└────────────────┘         └────────────────┘
```

## Key Architectural Decisions

### 1. Offline-First
- All data stored locally
- Works without internet
- Sync when backend added

### 2. Service Layer Pattern
- Abstract storage provider
- Easy to swap localStorage → API
- Single source of truth

### 3. Static Site Generation
- Pre-rendered pages
- Fast loading
- Great SEO
- Free hosting

### 4. Component-Based
- Reusable UI components
- Easy to maintain
- Scalable

## File Organization
```
/src
  /app               # Next.js app router
  /components        # React components
  /services          # Business logic
  /lib               # Utilities
  /data              # Static data (JSON)
  /public            # Static assets
```

## Data Flow
```
User Action
    ↓
Component
    ↓
Service Layer (scheduleService, workoutService)
    ↓
Storage Provider (localStorage or API)
    ↓
Data Persisted
    ↓
Component Re-renders
```