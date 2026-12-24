import { useEffect, useState } from "react";
import "./App.css";

const API = "https://campus-event-backend-wbrw.onrender.com";

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [page, setPage] = useState("dashboard");
  const [message, setMessage] = useState("");

  const [event, setEvent] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    eventDate: "",
    maxParticipants: "",
  });

  const [student, setStudent] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    eventId: "",
  });

  const loadData = async () => {
    try {
      const e = await fetch(`${API}/events`);
      const r = await fetch(`${API}/registrations`);
      if (!e.ok || !r.ok) throw new Error("Could not load data");
      setEvents(await e.json());
      setRegistrations(await r.json());
    } catch {
      setMessage("Unable to connect. Check that backend is running.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addEvent = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...event,
          maxParticipants: Number(event.maxParticipants),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setMessage("Event added successfully!");
      setEvent({
        title: "",
        description: "",
        category: "",
        venue: "",
        eventDate: "",
        maxParticipants: "",
      });
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteEvent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      const response = await fetch(`${API}/events/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setMessage(data.message);
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const registerStudent = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setMessage("Student registered successfully!");
      setStudent({
        studentName: "",
        rollNumber: "",
        email: "",
        department: "",
        eventId: "",
      });
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Campus Event Registration System</h1>
        <p>Manage campus events and student registrations</p>
      </header>

      <nav>
        {["dashboard", "events", "register", "registrations"].map((item) => (
          <button
            key={item}
            className={page === item ? "active" : ""}
            onClick={() => {
              setPage(item);
              setMessage("");
            }}
          >
            {item === "dashboard"
              ? "Dashboard"
              : item === "events"
                ? "Manage Events"
                : item === "register"
                  ? "Student Registration"
                  : "View Registrations"}
          </button>
        ))}
      </nav>

      {message && <p className="message">{message}</p>}

      <main>
        {page === "dashboard" && (
          <section>
            <h2>Dashboard</h2>
            <div className="stats">
              <div className="card">
                <h3>Total Events</h3>
                <h2>{events.length}</h2>
              </div>
              <div className="card">
                <h3>Total Registrations</h3>
                <h2>{registrations.length}</h2>
              </div>
            </div>
            <h2>Available Events</h2>
            {events.length === 0 ? (
              <p>No events added yet.</p>
            ) : (
              events.map((item) => (
                <div className="card" key={item._id}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p>Category: {item.category}</p>
                  <p>Venue: {item.venue}</p>
                  <p>Date: {new Date(item.eventDate).toLocaleDateString()}</p>
                </div>
              ))
            )}
          </section>
        )}

        {page === "events" && (
          <section>
            <h2>Add New Event</h2>
            <form onSubmit={addEvent}>
              <input
                placeholder="Event Title"
                required
                value={event.title}
                onChange={(e) => setEvent({ ...event, title: e.target.value })}
              />
              <textarea
                placeholder="Description"
                required
                value={event.description}
                onChange={(e) =>
                  setEvent({ ...event, description: e.target.value })
                }
              />
              <input
                placeholder="Category"
                required
                value={event.category}
                onChange={(e) =>
                  setEvent({ ...event, category: e.target.value })
                }
              />
              <input
                placeholder="Venue"
                required
                value={event.venue}
                onChange={(e) => setEvent({ ...event, venue: e.target.value })}
              />
              <label>Event Date</label>
              <input
                type="date"
                required
                value={event.eventDate}
                onChange={(e) =>
                  setEvent({ ...event, eventDate: e.target.value })
                }
              />
              <input
                type="number"
                min="1"
                placeholder="Maximum Participants"
                required
                value={event.maxParticipants}
                onChange={(e) =>
                  setEvent({ ...event, maxParticipants: e.target.value })
                }
              />
              <button type="submit">Add Event</button>
            </form>

            <h2>Manage Existing Events</h2>
            {events.map((item) => (
              <div className="card" key={item._id}>
                <h3>{item.title}</h3>
                <p>
                  {item.venue} | {item.category}
                </p>
                <button
                  className="delete"
                  onClick={() => deleteEvent(item._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </section>
        )}

        {page === "register" && (
          <section>
            <h2>Student Registration</h2>
            <form onSubmit={registerStudent}>
              <input
                placeholder="Student Name"
                required
                value={student.studentName}
                onChange={(e) =>
                  setStudent({ ...student, studentName: e.target.value })
                }
              />
              <input
                placeholder="Roll Number"
                required
                value={student.rollNumber}
                onChange={(e) =>
                  setStudent({ ...student, rollNumber: e.target.value })
                }
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={student.email}
                onChange={(e) =>
                  setStudent({ ...student, email: e.target.value })
                }
              />
              <input
                placeholder="Department"
                required
                value={student.department}
                onChange={(e) =>
                  setStudent({ ...student, department: e.target.value })
                }
              />
              <select
                required
                value={student.eventId}
                onChange={(e) =>
                  setStudent({ ...student, eventId: e.target.value })
                }
              >
                <option value="">Select Event</option>
                {events.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
              <button type="submit" disabled={events.length === 0}>
                Register Student
              </button>
            </form>
          </section>
        )}

        {page === "registrations" && (
          <section>
            <h2>All Registrations</h2>
            {registrations.length === 0 ? (
              <p>No registrations yet.</p>
            ) : (
              registrations.map((item) => (
                <div className="card" key={item._id}>
                  <h3>{item.studentName}</h3>
                  <p>Roll Number: {item.rollNumber}</p>
                  <p>Email: {item.email}</p>
                  <p>Department: {item.department}</p>
                  <p>Event: {item.eventId?.title || "Event unavailable"}</p>
                </div>
              ))
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
