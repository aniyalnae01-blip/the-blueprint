// ===================================
// THE BLUEPRINT
// Spiritual Growth Module
// ===================================

const SpiritualModule = {
  sections: [
    "Building My Relationship With God",
    "Developing My Prayer Life",
    "Studying and Understanding Scripture",
    "Developing Spiritual Discernment",
    "Practicing Obedience, Repentance and Surrender",
    "Growing in Fellowship and Community",
    "Establishing a Daily Time With God",
    "Spiritual Reflection and Journaling"
  ],

  bibleReadingPathway: [
    "John",
    "Mark",
    "Luke",
    "Matthew",
    "Acts",
    "Genesis",
    "Exodus",
    "Psalms",
    "Proverbs",
    "Romans",
    "Galatians",
    "Ephesians",
    "James",
    "1 John"
  ],

  studyMethod: [
    "Read",
    "Understand",
    "Observe",
    "Apply",
    "Reflect"
  ],

  dailyCheckIn: {
    prayer: false,
    bibleReading: false,
    reflection: false,
    fellowship: false
  },

  updateCheckIn(activity, completed) {
    if (activity in this.dailyCheckIn) {
      this.dailyCheckIn[activity] = completed;
    }
  }
};
