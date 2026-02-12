---
description: how to run the entire application locally and verify features
---

// turbo-all
1. Start the MySQL database container:
   ```bash
   docker compose up -d db
   ```

2. Apply migrations to the database:
   ```bash
   cd backend
   .venv/bin/python manage.py migrate
   ```

3. Seed the database with test learner and team data:
   ```bash
   cd backend
   .venv/bin/python seed_team.py
   ```

4. Start the backend development server:
   ```bash
   cd backend
   .venv/bin/python manage.py runserver 8000
   ```

5. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```

6. Verify the feature:
   - Open the frontend URL (e.g., http://localhost:5173, http://localhost:5174, or http://localhost:5175).
   - Log in with username `learner1` and password `password123`.
   - Check the dashboard for the "My Team" card.
