// ===================================
// THE BLUEPRINT
// Emotional Growth Module
// ===================================

const EmotionalModule = {
  focusAreas: [
    "Emotional Awareness",
    "Emotional Regulation",
    "Self-Confidence",
    "Healthy Boundaries",
    "Communication Skills",
    "Self-Respect",
    "Self-Compassion",
    "Conflict Resolution",
    "Personal Accountability",
    "Emotional Independence"
  ],

  checkIns: [],

  addCheckIn({
    mood,
    emotions = [],
    trigger = "",
    response = "",
    lesson = "",
    date = new Date().toISOString()
  }) {
    if (!mood) {
      throw new Error("Please select a mood.");
    }

    const entry = {
      id: crypto.randomUUID(),
      mood,
      emotions,
      trigger,
      response,
      lesson,
      date
    };

    this.checkIns.unshift(entry);
    return entry;
  },

  getCheckIns() {
    return this.checkIns;
  }
};
