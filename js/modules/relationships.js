// ===================================
// THE BLUEPRINT
// Relationships Module
// ===================================

const RelationshipsModule = {
  categories: [
    "Family",
    "Friendships",
    "Romantic Relationships",
    "Community",
    "Professional Relationships"
  ],

  reflections: [],
  importantDates: [],
  personalBoundaries: [],

  addReflection({
    category,
    title,
    reflection,
    lesson = "",
    date = new Date().toISOString()
  }) {
    const entry = {
      id: crypto.randomUUID(),
      category,
      title,
      reflection,
      lesson,
      date
    };

    this.reflections.unshift(entry);
    return entry;
  },

  addImportantDate({ title, date, category = "Personal" }) {
    const event = {
      id: crypto.randomUUID(),
      title,
      date,
      category
    };

    this.importantDates.push(event);
    return event;
  },

  addBoundary(title, description = "") {
    const boundary = {
      id: crypto.randomUUID(),
      title,
      description,
      createdAt: new Date().toISOString()
    };

    this.personalBoundaries.push(boundary);
    return boundary;
  }
};
