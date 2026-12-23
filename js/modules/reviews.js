// ===================================
// THE BLUEPRINT
// Progress & Reviews Module
// ===================================

const ReviewsModule = {
  reviews: [],

  createReview({
    type,
    period,
    wins = [],
    challenges = [],
    lessons = [],
    improvements = [],
    overallReflection = ""
  }) {
    const review = {
      id: crypto.randomUUID(),
      type,
      period,
      wins,
      challenges,
      lessons,
      improvements,
      overallReflection,
      createdAt: new Date().toISOString()
    };

    this.reviews.unshift(review);
    return review;
  },

  getReviews(type = null) {
    return type
      ? this.reviews.filter(review => review.type === type)
      : this.reviews;
  },

  deleteReview(id) {
    this.reviews = this.reviews.filter(
      review => review.id !== id
    );
  }
};
