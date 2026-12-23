// ===================================
// THE BLUEPRINT
// Header Component
// ===================================

const BlueprintHeader = {
  getDate() {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  },

  getPageTitle(page) {
    const titles = {
      dashboard: "Life Headquarters",
      calendar: "Calendar & Planner",
      routines: "Tasks & Routines",
      goals: "Goals & Vision",
      spiritual: "Spiritual Growth",
      physical: "Physical Growth",
      mental: "Mental Growth",
      emotional: "Emotional Growth",
      financial: "Financial Freedom",
      academic: "Academic Life",
      career: "Career Development",
      relationships: "Relationships",
      travel: "Experiences & Travel",
      journal: "Journal",
      library: "My Library",
      reviews: "Progress & Reviews",
      settings: "Settings"
    };

    return titles[page] || "The Blueprint";
  }
};
