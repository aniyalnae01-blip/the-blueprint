// ===================================
// THE BLUEPRINT
// Local Storage Manager
// ===================================

const BlueprintStorage = {
  save(key, data) {
    localStorage.setItem(
      `blueprint-${key}`,
      JSON.stringify(data)
    );
  },

  get(key, fallback = []) {
    const saved = localStorage.getItem(`blueprint-${key}`);

    if (!saved) return fallback;

    try {
      return JSON.parse(saved);
    } catch (error) {
      console.error("Unable to load saved data:", error);
      return fallback;
    }
  },

  remove(key) {
    localStorage.removeItem(`blueprint-${key}`);
  }
};
