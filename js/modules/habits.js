// ===================================
// THE BLUEPRINT
// Habits & Consistency Module
// ===================================

const HabitsModule = {
  habits: [],

  addHabit(name, category, frequency = "daily") {
    const habit = {
      id: Date.now(),
      name,
      category,
      frequency,
      completedDates: []
    };

    this.habits.push(habit);
    return habit;
  },

  completeHabit(id, date = new Date().toISOString().slice(0, 10)) {
    const habit = this.habits.find(item => item.id === id);

    if (habit && !habit.completedDates.includes(date)) {
      habit.completedDates.push(date);
    }
  },

  getHabits() {
    return this.habits;
  }
};
