# Domain Models

## Overview
This document defines the core domain entities and their relationships.

---

## User

Represents a system user.

Attributes:
- id
- email
- role
- created_at

Relationships:
- has one Profile
- has many WorkoutSessions
- has many TrainingPlans

---

## Profile

Represents user personal and physical data.

Attributes:
- full_name
- goal
- weight
- height
- date_of_birth
- gender

---

## TrainingPlan

Represents a structured training program.

Attributes:
- id
- title
- description
- visibility
- created_at

Relationships:
- belongs to User (creator)
- has many Routines
- has many Followers

---

## Routine

Represents a training unit (e.g., a day).

Attributes:
- id
- name
- day_index

Relationships:
- belongs to TrainingPlan
- has many Exercises

---

## Exercise

Represents a physical exercise.

Attributes:
- id
- name
- muscle_group
- equipment

---

## WorkoutSession

Represents a performed routine.

Attributes:
- id
- started_at
- ended_at
- completion_percentage

Relationships:
- belongs to User
- belongs to Routine
- has many WorkoutSets

---

## WorkoutSet

Represents a performed set.

Attributes:
- set_number
- reps
- weight
- rir

---

## WeightMeasurement

Represents body weight tracking.

Attributes:
- measured_at
- weight
- consistency_flag

---

## StagnationAssessment

Represents system evaluation of user performance.

Attributes:
- score
- status
- reasons

---

## Recommendation

Represents system-generated suggestions.

Attributes:
- type
- title
- description
- confidence

---

## NutritionProfile

Represents nutritional recommendations.

Attributes:
- calories
- protein
- carbs
- fats

---

## Key Concepts

### TrainingGoal
Defines the user's objective:
- hypertrophy
- fat loss
- endurance

### PerformanceMetrics
- volume
- progression
- consistency

### BehavioralData
- session frequency
- adherence
- completion rate