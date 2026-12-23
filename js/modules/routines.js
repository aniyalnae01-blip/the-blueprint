// ===================================
// THE BLUEPRINT
// Routines Module
// ===================================

const RoutinesModule = {
  routines: [],

  addRoutine(name, category, steps = []) {
    const routine = {
      id: Date.now(),
      name,
      category,
      steps,
      completed: false
    };

    this.routines.push(routine);
    return routine;
  },

  getRoutines() {
    return this.routines;
  },

  completeRoutine(id) {
    const routine = this.routines.find(item => item.id === id);

    if (routine) {
      routine.completed = true;
    }
  }
};
