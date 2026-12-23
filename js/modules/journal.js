// ===================================
// THE BLUEPRINT
// Journal & Reflection Module
// ===================================

const JournalModule = {
  entries: [],

  createEntry({
    title,
    content,
    category = "Personal",
    mood = "",
    tags = []
  }) {
    if (!content || !content.trim()) {
      throw new Error("Journal content cannot be empty.");
    }

    const entry = {
      id: crypto.randomUUID(),
      title: title || "Untitled Entry",
      content,
      category,
      mood,
      tags,
      bookmarked: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.entries.unshift(entry);
    return entry;
  },

  editEntry(id, updates) {
    const entry = this.entries.find(item => item.id === id);
    if (!entry) return;

    Object.assign(entry, updates, {
      updatedAt: new Date().toISOString()
    });

    return entry;
  },

  deleteEntry(id) {
    this.entries = this.entries.filter(item => item.id !== id);
  },

  toggleBookmark(id) {
    const entry = this.entries.find(item => item.id === id);
    if (entry) entry.bookmarked = !entry.bookmarked;
  },

  searchEntries(query) {
    const term = query.toLowerCase();

    return this.entries.filter(entry =>
      entry.title.toLowerCase().includes(term) ||
      entry.content.toLowerCase().includes(term)
    );
  },

  getEntries(category = null) {
    return category
      ? this.entries.filter(entry => entry.category === category)
      : this.entries;
  }
};
