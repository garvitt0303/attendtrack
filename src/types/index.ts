export interface Subject {
  id: string;
  name: string;
  description?: string;
  color?: string;
  classesHeld: number;
  classesAttended: number;
  attendancePerClass?: number;
  createdAt: Date;
}

export const SUBJECT_COLORS = [
  '#6366f1', // indigo
  '#3b82f6', // blue
  '#14b8a6', // teal
  '#10b981', // emerald
  '#f59e0b', // amber
  '#f97316', // orange
  '#f43f5e', // rose
  '#ec4899', // pink
] as const;

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  subjectName: string;
  date: Date;
  status: 'present' | 'absent' | 'backfill';
  backfill?: { classesHeld: number; classesAttended: number };
}

export interface AttendanceCalculations {
  classesToReachTarget: number;
  canSafelyMiss: number;
  totalClasses: number;
  totalAttended: number;
}
export interface AttendanceStats {
  totalSubjects: number;
  overallPercentage: number;
  attendanceLevel: 'excellent' | 'good' | 'needs-improvement' | 'poor';
  targetPercentage: number;
  calculations: AttendanceCalculations;
}