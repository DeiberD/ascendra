# Database Schema

## Users

| Field | Type | Description |
|------|------|------------|
| id | UUID | Primary key |
| email | TEXT | User email |
| password_hash | TEXT | Encrypted password |
| role_id | UUID | Role reference |

## Training Plans

| Field | Type | Description |
|------|------|------------|
| id | UUID | Primary key |
| creator_user_id | UUID | Owner |
| title | TEXT | Plan name |
| created_at | TIMESTAMP | Creation date |

## Workout Sessions

| Field | Type | Description |
|------|------|------------|
| id | UUID | Primary key |
| user_id | UUID | User |
| routine_id | UUID | Routine |
| started_at | TIMESTAMP | Start time |
| ended_at | TIMESTAMP | End time |

## Notes
- Relationships must be enforced via foreign keys
- Indexes must be added for performance