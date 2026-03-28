# Business Rules

## User Roles
- A user must have exactly one role.
- Roles available:
  - User
  - Trainer
  - Gym Administrator

## Training Plans
- A training plan must have a creator.
- A training plan can be public or private.
- A user can save multiple training plans.
- A user cannot save the same plan twice.

## Active Follower Logic
- A user is considered an active follower of a plan if:
  - They complete at least 75% of its routines.
- Active follower status must be recalculated periodically.

## Routines
- A routine must belong to a training plan.
- A routine must contain at least one exercise.

## Workout Sessions
- A workout session must be linked to a user and a routine.
- A session is considered completed if:
  - At least 80% of exercises are logged.

## Exercise Tracking
- Each exercise must include:
  - Number of sets
  - Repetitions
  - Weight
- Historical data must be stored for comparison.

## Weight Tracking
- Users must select two fixed days per week for weight tracking.
- Measurements should be taken at consistent times.
- Weekly weight is calculated as the average of the two measurements.

## Recommendations
- Recommendations must be linked to:
  - A user
  - Optionally a session or assessment
- Recommendations must include a confidence score.

## Stagnation Detection
- Stagnation must be evaluated using:
  - Performance trends
  - Training consistency
  - Volume progression
- The system must store reasons for stagnation detection.

## Data Integrity
- All relationships must be enforced via foreign keys.
- Critical actions must be logged.