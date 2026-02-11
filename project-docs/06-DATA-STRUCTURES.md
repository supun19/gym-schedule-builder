# Data Structures

## localStorage Schema

### Complete Structure
```javascript
{
  // User Profile
  "userProfile": {
    "height": 175,
    "heightUnit": "cm",
    "gender": "male",
    "birthYear": 1990,
    "weightUnit": "kg",
    "measurementUnit": "cm",
    "createdAt": "2025-02-10T08:00:00Z"
  },
  
  // Gym Settings (for trainers)
  "gymSettings": {
    "name": "Fitness Pro Gym",
    "logo": "data:image/png;base64,iVBORw0KG...",
    "phone": "+1234567890",
    "address": "123 Gym Street",
    "website": "https://fitnesspro.com",
    "updatedAt": "2025-02-10T08:00:00Z"
  },
  
  // Saved Schedules
  "savedSchedules": [
    {
      "id": "schedule_1707564821_abc123",
      "name": "Beginner Full Body",
      "type": "created",
      "createdAt": "2025-02-10T08:00:00Z",
      "updatedAt": "2025-02-10T08:00:00Z",
      "days": {
        "day1": [
          {
            "exerciseId": "ex001",
            "name": "Barbell Curl",
            "sets": [15, 12, 10, 8],
            "notes": "Focus on form",
            "order": 1
          }
        ],
        "day2": [],
        "day3": []
      },
      "metadata": {
        "totalDays": 3,
        "totalExercises": 15,
        "lastUsed": "2025-02-10T08:00:00Z"
      }
    }
  ],
  
  // Active Schedule ID
  "activeScheduleId": "schedule_1707564821_abc123",
  
  // Workout History (30 days)
  "workoutHistory": {
    "2025-02-10": {
      "scheduleId": "schedule_1707564821_abc123",
      "scheduleName": "Beginner Full Body",
      "day": "day1",
      "startTime": "2025-02-10T08:30:00Z",
      "endTime": "2025-02-10T09:45:00Z",
      "duration": 4500,
      "exercises": [
        {
          "exerciseId": "ex001",
          "name": "Barbell Curl",
          "sets": [
            {
              "setNumber": 1,
              "targetReps": 15,
              "actualReps": 15,
              "weight": 20,
              "weightUnit": "kg",
              "completed": true,
              "timestamp": "2025-02-10T08:32:00Z",
              "restTime": 90,
              "notes": ""
            }
          ]
        }
      ],
      "notes": "Felt strong today!",
      "rating": 4,
      "totalVolume": 12450
    }
  },
  
  // Personal Records
  "personalRecords": {
    "ex001": {
      "exerciseName": "Barbell Curl",
      "weight": 35,
      "reps": 8,
      "date": "2025-02-10",
      "oneRepMax": 43.75
    }
  },
  
  // Body Metrics
  "bodyMetrics": {
    "2025-02-10": {
      "weight": 75.5,
      "bodyFat": 15,
      "measurements": {
        "chest": 100,
        "waist": 82,
        "hips": 95,
        "bicep": 38,
        "thigh": 58
      },
      "notes": "Morning weigh-in",
      "recordedAt": "2025-02-10T08:00:00Z"
    }
  },
  
  // Body Goals
  "bodyGoals": {
    "weightGoal": {
      "target": 72,
      "startWeight": 78,
      "startDate": "2025-01-10",
      "targetDate": "2025-03-31",
      "type": "loss"
    }
  },
  
  // Custom Exercises
  "customExercises": [
    {
      "id": "custom_001",
      "name": "Farmer's Walk",
      "category": "full_body",
      "tags": ["strength", "grip", "core"],
      "equipment": ["dumbbells"],
      "difficulty": "intermediate",
      "defaultSets": 3,
      "defaultReps": ["30m", "30m", "30m"],
      "instructions": ["Hold heavy dumbbells", "Walk for distance"],
      "createdAt": "2025-02-10T08:00:00Z"
    }
  ],
  
  // App Preferences
  "preferences": {
    "theme": "light",
    "restTimerSound": true,
    "restTimerVibrate": true,
    "defaultRestTime": 90,
    "autoStartRest": true,
    "showExerciseGifs": true,
    "units": {
      "weight": "kg",
      "distance": "m",
      "height": "cm"
    }
  },
  
  // Sync Metadata (for future backend)
  "syncMetadata": {
    "lastSync": null,
    "needsSync": false,
    "changeQueue": []
  }
}
```

## Exercise Library Structure

### exercises.json
```json
{
  "exercises": [
    {
      "id": "ex001",
      "name": "Barbell Curl",
      "slug": "barbell-curl",
      "category": "arms",
      "tags": ["biceps", "upper_body", "arms"],
      "media": {
        "gif": "/exercises/images/barbell-curl/demo.gif",
        "thumbnail": "/exercises/images/barbell-curl/thumbnail.jpg",
        "muscleMap": "/exercises/images/barbell-curl/muscles.svg"
      },
      "muscles": {
        "primary": ["biceps_brachii"],
        "secondary": ["brachialis", "forearms"]
      },
      "equipment": ["barbell"],
      "difficulty": "beginner",
      "type": "strength",
      "instructions": [
        "Stand with feet shoulder-width apart",
        "Hold barbell with underhand grip"
      ],
      "tips": [
        "Don't swing the weight",
        "Keep your back straight"
      ],
      "commonMistakes": [
        "Using momentum",
        "Moving elbows forward"
      ],
      "alternatives": ["ex010", "ex011"],
      "defaultSets": 4,
      "defaultReps": [15, 12, 10, 8]
    }
  ]
}
```

## API Response Structures (Future)

### GET /api/schedules
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid-here",
      "userId": "user-uuid",
      "name": "Beginner Full Body",
      "days": {},
      "createdAt": "2025-02-10T08:00:00Z",
      "updatedAt": "2025-02-10T08:00:00Z"
    }
  ],
  "meta": {
    "total": 5,
    "page": 1,
    "limit": 10
  }
}
```

### POST /api/workouts
```json
{
  "success": true,
  "data": {
    "id": "workout-uuid",
    "userId": "user-uuid",
    "scheduleId": "schedule-uuid",
    "date": "2025-02-10",
    "exercises": [],
    "duration": 4500,
    "totalVolume": 12450
  }
}
```

## URL Sharing Structure

### Encoded Schedule URL
```
https://gymschedule.com/?s=N4IghgdgLgFg...

Decoded:
{
  "v": 1,
  "name": "Beginner Full Body",
  "days": {
    "day1": [...]
  },
  "gym": {
    "name": "Fitness Pro",
    "phone": "+123"
  }
}
```

## Export Formats

### CSV Export (Workout History)
```csv
Date,Schedule,Day,Exercise,Set,Weight,Reps,Completed,Notes
2025-02-10,Beginner Full Body,day1,Barbell Curl,1,20,15,true,
2025-02-10,Beginner Full Body,day1,Barbell Curl,2,25,12,true,
```

### JSON Export (Full Backup)
```json
{
  "version": "1.0",
  "exportDate": "2025-02-10T10:00:00Z",
  "data": {
    "schedules": [],
    "workouts": {},
    "bodyMetrics": {},
    "personalRecords": {},
    "preferences": {}
  }
}
```