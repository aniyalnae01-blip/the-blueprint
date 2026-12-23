// ===================================
// THE BLUEPRINT
// Progress Widget
// ===================================

const BlueprintProgressWidget = {
  calculatePercentage(completed, total) {
    if (total <= 0) return 0;

    return Math.round((completed / total) * 100);
  },

  getProgressMessage(percentage) {
    if (percentage === 100) return "Completed!";
    if (percentage >= 75) return "Almost there!";
    if (percentage >= 40) return "You're making progress!";
    if (percentage > 0) return "Keep going!";
    return "Let's get started!";
  }
};
