# Port Mapping Documentation

This document describes the ports used by the Capstone Management Platform MVP services.

## Services and Ports

| Service | Port | Protocol | Usage | Config Location |
| :--- | :--- | :--- | :--- | :--- |
| **Backend** | `8000` | HTTP | Django Dev Server | `backend/backend/settings.py`, `docker-compose.yml` |
| **Frontend** | `5173` | HTTP | Vite Dev Server | `docker-compose.yml`, `frontend/vite.config.ts` |
| **Database** | `3306` | TCP | MySQL Server | `docker-compose.yml`, `backend/backend/settings.py` |

## Environment Variables

- `DB_PORT`: Port for the MySQL database (default: `3306`).
- `VITE_API_URL`: URL for the backend API (default: `http://localhost:8000`).

## Port Conflicts

If you encounter a "Port already in use" error:
1. Ensure no other instances of the development servers are running.
2. Check for background processes using standard ports (8000, 5173, 3306).
3. If running via Docker, ensure no local services are using these ports.
