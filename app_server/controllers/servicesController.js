const eventsModel = require('../models/events');
const registrationsModel = require('../models/registrations');

exports.studentServices = (req, res) => {
  res.render('student-services', {
    title: 'Student Services | KLConnect',
    activeNav: 'student-services',
    openEvents: eventsModel.getAll().filter(e => e.status === 'Open')
  });
};

exports.registration = (req, res) => {
  const allEvents = eventsModel.getAll();
  const selectedId = req.params.id || req.query.eventId || '';
  const selectedEvent = selectedId ? eventsModel.getById(selectedId) : null;

  if (selectedId && !selectedEvent) {
    return res.status(404).render('error', {
      title: 'Event Not Found | KLConnect',
      statusCode: 404,
      message: `Cannot open registration: Academic event "${selectedId}" does not exist.`
    });
  }

  res.render('registration', {
    title: 'Student Registration | KLConnect',
    activeNav: 'student-services',
    events: allEvents,
    selectedEvent,
    registrations: registrationsModel.getAll()
  });
};

exports.submitRegistration = (req, res) => {
  const { studentName, hallTicket, department, email, eventId } = req.body;
  const event = eventsModel.getById(eventId);

  if (!event) {
    return res.status(404).render('error', {
      title: 'Event Not Found | KLConnect',
      statusCode: 404,
      message: 'Selected academic event could not be found.'
    });
  }

  if (event.status !== 'Open') {
    return res.status(400).render('registration', {
      title: 'Registration Closed | KLConnect',
      activeNav: 'student-services',
      events: eventsModel.getAll(),
      selectedEvent: event,
      registrations: registrationsModel.getAll(),
      errorMessage: `Registration for "${event.name}" is currently closed.`
    });
  }

  const saved = registrationsModel.add({
    studentName,
    hallTicket,
    department,
    email,
    eventId: event.id,
    eventName: event.name
  });

  res.render('registration', {
    title: 'Registration Confirmed | KLConnect',
    activeNav: 'student-services',
    events: eventsModel.getAll(),
    selectedEvent: event,
    preview: saved,
    registrations: registrationsModel.getAll()
  });
};

exports.listRegistrations = (req, res) => {
  res.render('registration', {
    title: 'Registered Students | KLConnect',
    activeNav: 'student-services',
    events: eventsModel.getAll(),
    selectedEvent: null,
    registrations: registrationsModel.getAll()
  });
};

exports.contact = (req, res) => {
  res.render('contact', {
    title: 'Contact Us | KLConnect',
    activeNav: 'contact'
  });
};