const Registration = require("../models/Registration");
const Event = require("../models/Event");

exports.addRegistration = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const registration = await Registration.create(req.body);
    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Student already registered for this event",
      });
    }
    res.status(400).json({ message: error.message });
  }
};

exports.getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate("eventId");
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
