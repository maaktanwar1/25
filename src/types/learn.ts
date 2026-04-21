/** Types for the Learn / Courses feature */

export interface LessonData {
  slug: string;
  title: string;
  order: number;
  durationMinutes: number;
  completed: boolean;
}

export interface CourseData {
  slug: string;
  title: string;
  description: string;
  initials: string;
  gradient: string;
  requiredPlan: "free" | "pro" | "premium";
  lessonCount: number;
  completedCount: number;
  enrolled: boolean;
  lessons: LessonData[];
}

export interface CourseListResponse {
  courses: CourseData[];
  stats: CourseStats;
  updatedAt: string;
}

export interface CourseStats {
  totalCourses: number;
  totalLessons: number;
  availableToYou: number;
  plan: string;
}

export interface CourseDetailResponse {
  course: CourseData;
  currentLesson: LessonData | null;
  updatedAt: string;
}
