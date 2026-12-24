# Campus Event Registration System
**GitHub Repository:** https://github.com/avnikansalcse16/fsd3-mt2.git

## 1. Project Overview
The Campus Event Registration System is a full-stack web application that allows students to view campus events and register for them. Administrators can add, view, and delete events and manage student registrations.

## 2. Technologies Used
- React.js and Vite
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- HTML, CSS and JavaScript
- Fetch API

## 3. Features
- Dashboard displaying event and registration information.
- Add, view and delete campus events.
- Student registration for available events.
- View all student registrations with event details.
- Required field validation.
- Prevention of duplicate registrations for the same event.
- MongoDB database integration.

## 4. Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── README.md
```

## 5. Database Configuration
**Database:** CampusEventDB

**Collections:**
- events
- registrations

MongoDB Atlas is used to store event and student registration information.

## 6. Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/events` | Add event |
| GET | `/api/events` | View events |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/registrations` | Register student |
| GET | `/api/registrations` | View registrations |

## 7. Installation and Setup

### Prerequisites
Install the following before running the project:
1. Node.js and npm
2. Visual Studio Code
3. MongoDB Atlas account
4. Git (optional, for version control)

### Step 1: Clone the Repository

Open the terminal and execute:

```bash
git clone https://github.com/YOUR-USERNAME/fsd3-mt2.git
```

Navigate into the project:

```bash
cd fsd3-mt2
```

### Step 2: Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder.

Add your MongoDB connection details:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your actual MongoDB Atlas connection string. Never upload the actual `.env` file to GitHub.

Start the backend server:

```bash
npm start
```

The backend server will run at:

`http://localhost:5000`

### Step 3: Frontend Setup

Open a second terminal in the project folder and navigate to frontend:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

### Step 4: Run the Complete Application

Keep both terminals running:
- Backend terminal: Express server on port 5000.
- Frontend terminal: Vite development server on port 5173.

The React frontend communicates with the backend using the Fetch API, and the backend stores and retrieves data from MongoDB.

## 8. How to Use the Application
1. Open the application in your browser.
2. View the Dashboard.
3. Go to Manage Events to add or delete events.
4. Go to Student Registration to register students.
5. Open View Registrations to see student registration details.

## 9. Conclusion
The Campus Event Registration System demonstrates full-stack web development using React.js, Node.js, Express.js and MongoDB. It provides an easy-to-use interface for managing campus events and student registrations through REST APIs.