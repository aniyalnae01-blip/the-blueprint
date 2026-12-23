// ===================================
// THE BLUEPRINT
// Settings Module
// ===================================

const SettingsModule = {
  preferences: {
    theme: "luxury",
    accentColor: "#03A6AE",
    fontSize: "medium",
    weekStartsOn: "Sunday",
    dateFormat: "MM/DD/YYYY",
    notifications: true,
    soundEffects: false,
    privacyMode: true
  },

  updatePreference(key, value) {
    if (key in this.preferences) {
      this.preferences[key] = value;
      return true;
    }

    return false;
  },

  getPreferences() {
    return { ...this.preferences };
  },

  resetPreferences() {
    this.preferences = {
      theme: "luxury",
      accentColor: "#03A6AE",
      fontSize: "medium",
      weekStartsOn: "Sunday",
      dateFormat: "MM/DD/YYYY",
      notifications: true,
      soundEffects: false,
      privacyMode: true
    };
  }
};
