const events = [
  {
    id: 'ACT101',
    name: 'Full-Stack Development Workshop',
    category: 'Technical Workshop',
    department: 'Artificial Intelligence',
    description: 'Hands-on workshop covering Node.js, Express.js, Pug templates, Bootstrap responsive grids, and REST API design for building full-stack web portals.',
    date: '12 February 2027',
    time: '09:30 AM - 04:00 PM',
    venue: 'Computer Laboratory, C-Block',
    coordinator: 'Dr. K. Ramesh Kumar',
    capacity: 40,
    deadline: '10 February 2027',
    status: 'Open'
  },
  {
    id: 'ACT102',
    name: 'Artificial Intelligence Hackathon',
    category: 'Hackathon',
    department: 'AI & Data Science',
    description: 'A 24-hour team hackathon focused on building practical AI and computer vision solutions for campus and industrial automation challenges.',
    date: '18 February 2027',
    time: '09:00 AM onwards',
    venue: 'Innovation Centre, R&D Block',
    coordinator: 'Prof. S. Lakshmi Narayana',
    capacity: 60,
    deadline: '15 February 2027',
    status: 'Open'
  },
  {
    id: 'ACT103',
    name: 'Research Methodology Seminar',
    category: 'Seminar',
    department: 'Computer Science',
    description: 'An academic seminar on literature review techniques, experimental design, and publishing in peer-reviewed IEEE and Springer journals.',
    date: '28 February 2027',
    time: '10:30 AM - 01:00 PM',
    venue: 'Seminar Hall 2, Main Block',
    coordinator: 'Dr. M. Anitha',
    capacity: 100,
    deadline: '25 February 2027',
    status: 'Closed'
  },
  {
    id: 'ACT104',
    name: 'Industry Expert Lecture on Cloud Native Apps',
    category: 'Guest Lecture',
    department: 'Electronics and Communication',
    description: 'Distinguished industry architects share insights on microservices, serverless deployment, and CI/CD pipelines.',
    date: '2 March 2027',
    time: '02:00 PM - 04:00 PM',
    venue: 'Main Auditorium, Jasmine Hall',
    coordinator: 'Dr. P. Venkata Rao',
    capacity: 250,
    deadline: '28 February 2027',
    status: 'Open'
  },
  {
    id: 'ACT105',
    name: 'Full-Stack Certification Programme',
    category: 'Certification Programme',
    department: 'Information Technology',
    description: 'A structured 5-day certification programme covering MVC architecture, MongoDB, Express, React/Pug, and cloud deployment on Netlify.',
    date: '10 March 2027',
    time: '09:00 AM - 05:00 PM',
    venue: 'Software Lab 3, IT Block',
    coordinator: 'Dr. N. Swathi',
    capacity: 50,
    deadline: '5 March 2027',
    status: 'Open'
  }
];

module.exports = {
  getAll: () => events,
  getById: (id) => events.find(e => e.id.toUpperCase() === String(id).toUpperCase()),
  getUpcoming: (limit = 3) => events.slice(0, limit),
  search: (query) => {
    if (!query) return events;
    const q = query.toLowerCase();
    return events.filter(e =>
      e.id.toLowerCase().includes(q) ||
      e.name.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q)
    );
  }
};
