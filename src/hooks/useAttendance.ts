import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Subject, AttendanceRecord, AttendanceStats, AttendanceCalculations } from '../types';

export function useAttendance() {
  const [storedSubjects, setStoredSubjects] = useLocalStorage<Subject[]>('attendance-subjects', []);
  const [storedRecords, setStoredRecords] = useLocalStorage<AttendanceRecord[]>('attendance-records', []);
  const [threshold, setThreshold] = useLocalStorage<number>('attendance-threshold', 75);

  // Convert date strings back to Date objects
  const subjects = useMemo(() => 
    storedSubjects.map(subject => ({
      ...subject,
      createdAt: new Date(subject.createdAt)
    })), [storedSubjects]
  );

  const records = useMemo(() => 
    storedRecords.map(record => ({
      ...record,
      date: new Date(record.date)
    })), [storedRecords]
  );

  const setSubjects = useCallback((updater: Subject[] | ((prev: Subject[]) => Subject[])) => {
    setStoredSubjects(updater);
  }, [setStoredSubjects]);

  const setRecords = useCallback((updater: AttendanceRecord[] | ((prev: AttendanceRecord[]) => AttendanceRecord[])) => {
    setStoredRecords(updater);
  }, [setStoredRecords]);

  const addSubject = useCallback((name: string, classesHeld: number = 0, classesAttended: number = 0) => {
    const newSubject: Subject = {
      id: crypto.randomUUID(),
      name,
      classesHeld,
      classesAttended,
      createdAt: new Date(),
    };
    setSubjects(prev => [...prev, newSubject]);
    return newSubject;
  }, [setSubjects]);

  const updateSubject = useCallback((id: string, updates: Partial<Subject>) => {
    setSubjects(prev => prev.map(subject => 
      subject.id === id ? { ...subject, ...updates } : subject
    ));
  }, [setSubjects]);

  const deleteSubject = useCallback((id: string) => {
    setSubjects(prev => prev.filter(subject => subject.id !== id));
    setRecords(prev => prev.filter(record => record.subjectId !== id));
  }, [setSubjects, setRecords]);

  const markAttendance = useCallback((subjectId: string, status: 'present' | 'absent') => {
    const subject = subjects.find(s => s.id === subjectId);
    if (!subject) return;

    // Update subject counters
    const updatedSubject = {
      ...subject,
      classesHeld: subject.classesHeld + 1,
      classesAttended: status === 'present' ? subject.classesAttended + 1 : subject.classesAttended,
    };

    setSubjects(prev => prev.map(s => s.id === subjectId ? updatedSubject : s));

    // Add to history
    const newRecord: AttendanceRecord = {
      id: crypto.randomUUID(),
      subjectId,
      subjectName: subject.name,
      date: new Date(),
      status,
    };

    setRecords(prev => [newRecord, ...prev]);
  }, [subjects, setSubjects, setRecords]);

  const stats: AttendanceStats = useMemo(() => {
    const totalSubjects = subjects.length;
    const thresholdDecimal = threshold / 100;

    if (totalSubjects === 0) {
      return {
        totalSubjects: 0,
        overallPercentage: 0,
        attendanceLevel: 'poor',
        calculations: {
          classesToReachTarget: 0,
          canSafelyMiss: 0,
          totalClasses: 0,
          totalAttended: 0
        },
        threshold
      };
    }

    const totalClasses = subjects.reduce((sum, s) => sum + (s.classesHeld * (s.attendancePerClass || 1)), 0);
    const totalAttended = subjects.reduce((sum, s) => sum + (s.classesAttended * (s.attendancePerClass || 1)), 0);

    const overallPercentage = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 10000) / 100 : 0;

    let attendanceLevel: AttendanceStats['attendanceLevel'] = 'poor';
    const excellentThreshold = Math.min(threshold + 10, 100);
    const needsImprovementThreshold = Math.max(threshold - 15, 0);

    if (overallPercentage >= excellentThreshold) attendanceLevel = 'excellent';
    else if (overallPercentage >= threshold) attendanceLevel = 'good';
    else if (overallPercentage >= needsImprovementThreshold) attendanceLevel = 'needs-improvement';

    let classesToReachTarget = 0;
    if (overallPercentage < threshold) {
      const targetAttended = thresholdDecimal * totalClasses;
      if (totalAttended < targetAttended) {
        classesToReachTarget = Math.ceil((targetAttended - totalAttended) / (1 - thresholdDecimal));
      }
    }

    let canSafelyMiss = 0;
    if (overallPercentage >= threshold) {
      const buffer = totalAttended - (thresholdDecimal * totalClasses);
      canSafelyMiss = buffer > 0 ? Math.floor(buffer / thresholdDecimal) : 0;
    }

    const calculations: AttendanceCalculations = {
      classesToReachTarget,
      canSafelyMiss,
      totalClasses,
      totalAttended
    };

    return {
      totalSubjects,
      overallPercentage,
      attendanceLevel,
      calculations,
      threshold
    };
  }, [subjects, threshold]);

  return {
    subjects,
    records,
    stats,
    threshold,
    setThreshold,
    addSubject,
    updateSubject,
    deleteSubject,
    markAttendance,
  };
}