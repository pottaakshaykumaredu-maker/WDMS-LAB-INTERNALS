const announcements = [
  {
    id: 'ANN01',
    title: 'MERN Stack Development Workshop — Registration Open',
    date: '06 Feb 2027',
    deadlineText: 'Deadline: 10 February 2027',
    eventId: 'ACT101',
    status: 'Open'
  },
  {
    id: 'ANN02',
    title: 'AI Innovation Challenge (Hackathon) — Apply Now',
    date: '08 Feb 2027',
    deadlineText: 'Deadline: 15 February 2027',
    eventId: 'ACT102',
    status: 'Open'
  },
  {
    id: 'ANN03',
    title: 'Research Methodology Seminar — Registration Closed',
    date: '25 Feb 2027',
    deadlineText: 'Registration Closed',
    eventId: 'ACT103',
    status: 'Closed'
  }
];

module.exports = {
  getAll: () => announcements
};
