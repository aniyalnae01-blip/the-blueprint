// ===================================
// THE BLUEPRINT
// SMART Goals & Vision Module
// ===================================

const GoalsModule = {
  goals: [],

  createGoal({
    title,
    specific,
    measurable,
    achievable,
    relevant,
    deadline,
    category,
    actionSteps = []
  }) {
    const required = [
      title,
      specific,
      measurable,
      achievable,
      relevant,
      deadline,
      category
    ];

    if (required.some(value => !value || !String(value).trim())) {
      throw new Error("Complete every SMART goal field.");
    }

    const goal = {
      id: crypto.randomUUID(),
      title,
      category,

      smart: {
        specific,
        measurable,
        achievable,
        relevant,
        deadline
      },

      actionSteps: actionSteps.map(step => ({
        id: crypto.randomUUID(),
        description: step,
        completed: false
      })),

      progress: 0,
      status: "In Progress",
      createdAt: new Date().toISOString()
    };

    this.goals.push(goal);
    return goal;
  },

  updateProgress(id, percentage) {
    const goal = this.goals.find(item => item.id === id);

    if (!goal) return;

    goal.progress = Math.min(100, Math.max(0, percentage));

    goal.status = goal.progress === 100
      ? "Completed"
      : "In Progress";
  },

  getGoals(category = null) {
    return category
      ? this.goals.filter(goal => goal.category === category)
      : this.goals;
  },

  deleteGoal(id) {
    this.goals = this.goals.filter(goal => goal.id !== id);
  }
};
