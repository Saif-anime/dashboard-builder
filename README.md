md
# Dashboard Builder POC

## Run with Docker
docker-compose up --build

text
Then open http://localhost in browser.

## Run locally (dev mode)
### Backend
cd backend
npm install
npm run dev

text
### Frontend
cd frontend
npm install
npm run dev

text
Frontend will run on http://localhost:5173 with proxy to backend.

## Features
- Dynamic widget registry – add new chart types without modifying core layout.
- Persistence – layout and widget config stored in localStorage.
- Four chart types: categorical (bar), temporal (line), hierarchical (treemap), relational (scatter).
- Concurrent data fetching with react-query.
- Error handling per widget.