// ===================================
// THE BLUEPRINT
// Experiences & Travel Module
// ===================================

const TravelModule = {
  trips: [],
  bucketList: [],
  experiences: [],

  addTrip({
    destination,
    startDate,
    endDate,
    budget = 0,
    travelers = []
  }) {
    const trip = {
      id: crypto.randomUUID(),
      destination,
      startDate,
      endDate,
      budget,
      travelers,
      expenses: [],
      status: "Planning"
    };

    this.trips.push(trip);
    return trip;
  },

  addTripExpense(tripId, description, amount) {
    const trip = this.trips.find(item => item.id === tripId);

    if (!trip || !Number.isFinite(amount) || amount < 0) return;

    trip.expenses.push({
      id: crypto.randomUUID(),
      description,
      amount,
      date: new Date().toISOString()
    });
  },

  addBucketListItem(title, category = "Experience") {
    const item = {
      id: crypto.randomUUID(),
      title,
      category,
      completed: false
    };

    this.bucketList.push(item);
    return item;
  },

  completeBucketListItem(id) {
    const item = this.bucketList.find(entry => entry.id === id);
    if (item) item.completed = true;
  },

  addExperience(title, date = new Date().toISOString()) {
    const experience = {
      id: crypto.randomUUID(),
      title,
      date
    };

    this.experiences.push(experience);
    return experience;
  }
};
