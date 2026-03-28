# API Contracts

## Overview
Defines communication between Next.js backend and FastAPI service.

---

## Stagnation Analysis

### Endpoint
POST /ml/stagnation/analyze

### Request
```json
{
  "user_id": "uuid",
  "plan_id": "uuid",
  "training_history": [],
  "recent_sessions": [],
  "weekly_volume": 12000,
  "consistency_score": 0.8
}
```

### Response
```json
{
  "stagnation_score": 0.65,
  "status": "possible_stagnation",
  "reasons": [
    "volume_plateau",
    "low_progression_rate"
  ]
}
```

---

## Recommendation Generation

### Endpoint
POST /ml/recommendations/generate

### Request
```json
{
  "user_id": "uuid",
  "stagnation_score": 0.65,
  "training_goal": "hypertrophy"
}
```

### Response
```json
{
  "recommendations": [
    {
      "type": "progression",
      "title": "Increase load",
      "description": "Increase weight by 2.5%",
      "confidence": 0.9
    }
  ]
}
```

---

## Nutrition Estimation

### Endpoint
POST /ml/nutrition/estimate

### Request
```json
{
  "user_id": "uuid",
  "weight": 70,
  "height": 175,
  "goal": "fat_loss"
}
```

### Response
```json
{
  "calories": 2200,
  "protein": 140,
  "carbs": 250,
  "fats": 60
}
```

---

## Workout Energy Estimation

### Endpoint
POST /ml/workout/calories-estimate

### Request
```json
{
  "session_id": "uuid",
  "duration_minutes": 60,
  "volume": 15000
}
```

### Response
```json
{
  "estimated_calories": 400
}
```

---

### Design Principles
- All endpoints must be stateless
- Responses must be deterministic given the same input
- Errors must follow a consistent format