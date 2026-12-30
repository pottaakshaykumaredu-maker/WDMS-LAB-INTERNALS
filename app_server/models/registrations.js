const registrations = [];

module.exports = {
  getAll: () => registrations,
  add: (entry) => {
    const record = {
      id: `REG${1001 + registrations.length}`,
      studentName: entry.studentName,
      hallTicket: entry.hallTicket,
      department: entry.department,
      email: entry.email,
      eventId: entry.eventId,
      eventName: entry.eventName,
      registeredAt: new Date().toLocaleString()
    };
    registrations.push(record);
    return record;
  }
};