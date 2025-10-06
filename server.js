const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/patientAppointments', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Mongoose schema for Appointment
const appointmentSchema = new mongoose.Schema({
  patientSelect: String,
  date: String,
  timeRange: String,
  patientName: String,
  gender: String,
  email: String,
  phoneCountry: String,
  phoneNumber: String,
  doctor: String,
  appointmentPriority: String,
  liveConsultant: String,
  notes: String,
  status: String,
  nurse: String,
  caseId: String,
  encounterId: String,
  paymentMode: String,
  paymentStatus: String
});

const Appointment = mongoose.model('Appointment', appointmentSchema);

// POST endpoint to save appointment
app.post('/api/appointments', async (req, res) => {
  try {
    const appointmentData = req.body;
    const newAppointment = new Appointment(appointmentData);
    await newAppointment.save();
    res.status(201).json({ message: 'Appointment saved successfully' });
  } catch (error) {
    console.error('Error saving appointment:', error);
    res.status(500).json({ message: 'Error saving appointment' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
