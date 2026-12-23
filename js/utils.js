// ===================================
// THE BLUEPRINT
// Shared Utility Functions
// ===================================

const BlueprintUtils = {
  generateId() {
    return crypto.randomUUID();
  },

  formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  },

  getToday() {
    return new Date().toISOString().split("T")[0];
  }
};
