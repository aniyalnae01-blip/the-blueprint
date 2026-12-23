// ===================================
// THE BLUEPRINT
// Calendar Widget
// ===================================

const BlueprintCalendarWidget = {
  getMonthName(date = new Date()) {
    return date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    });
  },

  getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  },

  getFirstDay(year, month) {
    return new Date(year, month, 1).getDay();
  }
};
