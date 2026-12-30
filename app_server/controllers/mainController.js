const eventsModel = require('../models/events');
const announcementsModel = require('../models/announcements');

exports.home = (req, res) => {
  res.render('home', {
    title: 'KLConnect | KL University Academic Portal',
    activeNav: 'home',
    upcomingEvents: eventsModel.getUpcoming(3),
    announcements: announcementsModel.getAll()
  });
};

exports.about = (req, res) => {
  res.render('about', {
    title: 'About Us | KLConnect',
    activeNav: 'about'
  });
};

exports.campusLife = (req, res) => {
  res.render('campus-life', {
    title: 'Campus Life | KLConnect',
    activeNav: 'campus-life',
    events: eventsModel.getAll()
  });
};

exports.news = (req, res) => {
  res.render('news', {
    title: 'News & Announcements | KLConnect',
    activeNav: 'news',
    announcements: announcementsModel.getAll()
  });
};
