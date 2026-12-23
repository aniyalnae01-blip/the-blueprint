// ===================================
// THE BLUEPRINT
// Mental Growth Module
// ===================================

const MentalModule = {
  focusAreas: [
    "Continuous Learning",
    "Memory Improvement",
    "Critical Thinking",
    "Problem Solving",
    "Concentration & Focus",
    "Reading & Knowledge",
    "Creativity",
    "Intellectual Curiosity",
    "Personal Development"
  ],

  dailyCheckIn: {
    reading: false,
    learning: false,
    brainExercise: false,
    reflection: false
  },

  learningLog: [],

  addLearningEntry(title, notes = "", category = "General") {
    const entry = {
      id: crypto.randomUUID(),
      title,
      notes,
      category,
      date: new Date().toISOString()
    };

    this.learningLog.push(entry);
    return entry;
  },

  updateCheckIn(activity, completed) {
    if (activity in this.dailyCheckIn) {
      this.dailyCheckIn[activity] = completed;
    }
  },

  getLearningHistory() {
    return this.learningLog;
  }
};
