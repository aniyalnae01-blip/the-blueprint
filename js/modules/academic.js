// ===================================
// THE BLUEPRINT
// Academic Life Module
// ===================================

const AcademicModule = {
  courses: [],
  assignments: [],
  exams: [],

  addCourse({
    name,
    code = "",
    credits = 0,
    instructor = "",
    semester = ""
  }) {
    const course = {
      id: crypto.randomUUID(),
      name,
      code,
      credits,
      instructor,
      semester,
      grades: []
    };

    this.courses.push(course);
    return course;
  },

  addAssignment({
    courseId,
    title,
    dueDate,
    status = "Not Started"
  }) {
    const assignment = {
      id: crypto.randomUUID(),
      courseId,
      title,
      dueDate,
      status
    };

    this.assignments.push(assignment);
    return assignment;
  },

  addExam({ courseId, title, date }) {
    const exam = {
      id: crypto.randomUUID(),
      courseId,
      title,
      date
    };

    this.exams.push(exam);
    return exam;
  },

  addGrade(courseId, score, possiblePoints) {
    const course = this.courses.find(item => item.id === courseId);

    if (!course || possiblePoints <= 0) return;

    course.grades.push({
      score,
      possiblePoints,
      percentage: (score / possiblePoints) * 100
    });
  },

  getCourseAverage(courseId) {
    const course = this.courses.find(item => item.id === courseId);

    if (!course || course.grades.length === 0) return null;

    const earned = course.grades.reduce(
      (sum, grade) => sum + grade.score, 0
    );

    const possible = course.grades.reduce(
      (sum, grade) => sum + grade.possiblePoints, 0
    );

    return (earned / possible) * 100;
  }
};
