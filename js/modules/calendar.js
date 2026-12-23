// ===================================
// THE BLUEPRINT
// Calendar & Planner Module
// ===================================

const CalendarModule = {
  events: [],

  addEvent(event) {
    const newEvent = {
      id: Date.now(),
      title: event.title,
      date: event.date,
      time: event.time || "",
      category: event.category || "Personal"
    };

    this.events.push(newEvent);
    return newEvent;
  },

  getEvents() {
    return this.events;
  }
};
