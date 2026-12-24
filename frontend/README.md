# Campus Event Registration System

**GitHub Repository:** https://github.com/avnikansalcse16/fsd3-mt2.git

## 1. Project Overview
## Setup Instructions

1. Clone or download the project repository.
2. Open the project folder in VS Code.
3. Install backend dependencies:

```bash
cd backend
npm install
```

4. Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

5. Install frontend dependencies:

```bash
cd frontend
npm install
```

## Usage Instructions

1. Start the backend server:

```bash
cd backend
npm run dev
```

2. Open another terminal and start the frontend:

```bash
cd frontend
npm run dev
```

3. Open the local URL provided by Vite (usually `http://localhost:5173`).
4. Use the Dashboard to view event and registration counts.
5. Use Manage Events to add or delete events.
6. Use Student Registration to register students.
7. Use View Registrations to see registered students and their event details.

**Note:** Keep the backend server running while using the application.