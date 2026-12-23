// ===================================
// THE BLUEPRINT
// Physical Growth Module
// ===================================

const PhysicalModule = {
  sections: [
    "Weight Gain & Physique Development",
    "Nutrition & Healthier Eating",
    "Gym & Muscle Development",
    "Endurance & Cardiovascular Health",
    "Hair Growth & Hair Health",
    "Skincare & Clearer Skin",
    "Natural Detox & Internal Wellness",
    "Personal Hygiene & Body Care",
    "Dental Hygiene",
    "Sleep & Recovery",
    "Supplements & Vitamins",
    "Daily Physical Care Routine",
    "Weekly Physical Growth Checklist",
    "Monthly Physical Progress Tracker"
  ],

  workoutSchedule: {
    Monday: "Glutes & Hamstrings",
    Tuesday: "Upper Body & Core",
    Wednesday: "Recovery",
    Thursday: "Quads & Glutes",
    Friday: "Rest or Light Activity",
    Saturday: "Glutes, Core & Endurance",
    Sunday: "Rest"
  },

  dailyCheckIn: {
    nutrition: false,
    hydration: false,
    movement: false,
    skincare: false,
    dentalCare: false,
    sleep: false
  },

  updateCheckIn(activity, completed) {
    if (activity in this.dailyCheckIn) {
      this.dailyCheckIn[activity] = completed;
    }
  }
};
