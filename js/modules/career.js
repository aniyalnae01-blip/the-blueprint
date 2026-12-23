// ===================================
// THE BLUEPRINT
// Career Development Module
// ===================================

const CareerModule = {
  opportunities: [],
  experiences: [],
  certifications: [],
  achievements: [],

  addOpportunity({
    title,
    organization,
    type = "Job",
    deadline = "",
    status = "Interested"
  }) {
    const opportunity = {
      id: crypto.randomUUID(),
      title,
      organization,
      type,
      deadline,
      status,
      createdAt: new Date().toISOString()
    };

    this.opportunities.push(opportunity);
    return opportunity;
  },

  addExperience({
    position,
    organization,
    startDate,
    endDate = "",
    description = ""
  }) {
    const experience = {
      id: crypto.randomUUID(),
      position,
      organization,
      startDate,
      endDate,
      description
    };

    this.experiences.push(experience);
    return experience;
  },

  addCertification(name, issuer, date = "") {
    const certification = {
      id: crypto.randomUUID(),
      name,
      issuer,
      date
    };

    this.certifications.push(certification);
    return certification;
  },

  addAchievement(title, date = new Date().toISOString()) {
    const achievement = {
      id: crypto.randomUUID(),
      title,
      date
    };

    this.achievements.push(achievement);
    return achievement;
  }
};
