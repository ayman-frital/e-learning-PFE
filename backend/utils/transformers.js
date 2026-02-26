/**
 * Transform Course Document to DTO
 */
export const toCourseDTO = (course) => {
  if (!course) return null;
  const dto = {
    id: course._id,
    title: course.title,
    slug: course.slug,
    description: course.description,
    category: course.category,
    status: course.status,
    level: course.level,
    thumbnail: course.thumbnail,
    totalDuration: course.totalDuration,
    modules: course.modules ? course.modules.map(toModuleDTO) : [],
    updatedAt: course.updatedAt,
  };
  return dto;
};

export const toModuleDTO = (mod) => ({
  id: mod._id,
  title: mod.title,
  description: mod.description,
  order: mod.order,
  lessons: mod.lessons ? mod.lessons : [], // Lessons usually handled separately or embedded
});

export const toEnrollmentDTO = (enrollment) => {
  if (!enrollment) return null;
  return {
    id: enrollment._id,
    courseId: enrollment.course,
    progress: enrollment.progressPercentage,
    status: enrollment.progressPercentage === 100 ? 'completed' : 'in_progress',
    lastAccessed: enrollment.lastAccessedAt,
  };
};