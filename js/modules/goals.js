// ===================================
// THE BLUEPRINT
// Goals & Vision Module
// ===================================

const GoalsModule = {
  goals: [],

  addGoal(title, category, targetDate = "") {
    const goal = {
      id: Date.now(),
      title,
      category,
      targetDate,
      milestones: [],
      progress: 0,
      completed: false
    };

    this.goals.push(goal);
    return goal;
  },

  updateProgress(id, progress) {
    const goal = this.goals.find(item => item.id === id);

    if (goal) {
      goal.progress = Math.min(100, Math.max(0, progress));
      goal.completed = goal.progress === 100;
    }
  },

  getGoals() {
    return this.goals;
  }
};
