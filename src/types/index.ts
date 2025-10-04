export interface Subject {
  id: string;
  name: string;
  classesHeld: number;
  classesAttended: number;
  attendancePerClass?: number;
  createdAt: Date;
}

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  subjectName: string;
  date: Date;
  status: 'present' | 'absent';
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
  calculations: AttendanceCalculations;
  threshold: number;
}
