const eventsModel = require('../models/events');

exports.academics = (req, res) => {
  res.render('academics', {
    title: 'Academics | KLConnect',
    activeNav: 'academics',
    events: eventsModel.getAll()
  });
};

exports.research = (req, res) => {
  res.render('research', {
    title: 'Research | KLConnect',
    activeNav: 'research',
    events: eventsModel.getAll().filter(e =>
      e.category === 'Seminar' || e.category === 'Hackathon'
    )
  });
};

exports.listEvents = (req, res) => {
  const query = (req.query.q || '').trim();
  const category = (req.query.category || '').trim();
  let results = eventsModel.search(query);
  if (category) {
    results = results.filter(e => e.category.toLowerCase() === category.toLowerCase());
  }
  res.render('events', {
    title: 'Academic Events | KLConnect',
    activeNav: 'news',
    events: results,
    query,
    selectedCategory: category
  });
};

exports.eventDetails = (req, res) => {
  const event = eventsModel.getById(req.params.id);
  if (!event) {
    return res.status(404).render('error', {
      title: 'Event Not Found | KLConnect',
      statusCode: 404,
      message: `No academic event was found with ID "${req.params.id}".`
    });
  }
  res.render('event-details', {
    title: `${event.name} | KLConnect`,
    activeNav: 'news',
    event
  });
};

exports.calendar = (req, res) => {
  res.render('calendar', {
    title: 'Academic Calendar | KLConnect',
    activeNav: 'news',
    events: eventsModel.getAll()
  });
};
