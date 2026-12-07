window.lessonData = [];
window.registerLesson = function registerLesson(lesson) {
  const label = lesson && lesson.id ? `"${lesson.id}"` : '(unknown lesson)';
  const errors = [];
  if (!lesson || typeof lesson !== 'object') errors.push('lesson must be an object');
  else {
    if (!lesson.id || !lesson.title || !lesson.content || !Array.isArray(lesson.quiz)) {
      errors.push('missing a required field (id, title, content or quiz)');
    }
    if (window.lessonData.some(item => item.id === lesson.id)) errors.push('duplicate lesson id');
    (lesson.quiz || []).forEach((question, index) => {
      if (!question.question || !Array.isArray(question.options) || !Number.isInteger(question.correct) || question.correct < 0 || question.correct >= question.options.length) {
        errors.push(`invalid quiz question ${index + 1}`);
      }
    });
  }
  if (errors.length) throw new Error(`[Lesson registry] ${label}: ${errors.join('; ')}`);
  window.lessonData.push(lesson);
};
