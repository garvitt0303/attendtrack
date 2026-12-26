import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Subject, AttendanceRecord, AttendanceStats, AttendanceCalculations } from '../types';
import { SUBJECT_COLORS } from '../types';

export function useAttendance() {
  const [storedSubjects, setStoredSubjects] = useLocalStorage<Subject[]>('attendance-subjects', []);
  const [storedRecords, setStoredRecords] = useLocalStorage<AttendanceRecord[]>('attendance-records', []);
  const [targetPercentage, setTargetPercentage] = useLocalStorage<number>('attendance-target-percentage', 75);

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

  const addSubject = useCallback((name: string, classesHeld: number = 0, classesAttended: number = 0, description: string = '', color: string = SUBJECT_COLORS[0]) => {
    const newSubject: Subject = {
      id: crypto.randomUUID(),
      name,
      description: description || undefined,
      color,
      classesHeld,
      classesAttended,
      createdAt: new Date(),
    };
    setSubjects(prev => [...prev, newSubject]);

    if (classesHeld > 0) {
      const backfillRecord: AttendanceRecord = {
        id: crypto.randomUUID(),
        subjectId: newSubject.id,
        subjectName: name,
        date: new Date(),
        status: 'backfill',
        backfill: { classesHeld, classesAttended },
      };
      setRecords(prev => [backfillRecord, ...prev]);
    }

    return newSubject;
  }, [setSubjects, setRecords]);

  const updateSubject = useCallback((id: string, updates: Partial<Subject>) => {
    setSubjects(prev => prev.map(subject => 
      subject.id === id ? { ...subject, ...updates } : subject
    ));
  }, [setSubjects]);

  const deleteSubject = useCallback((id: string) => {
    setSubjects(prev => prev.filter(subject => subject.id !== id));
    setRecords(prev => prev.filter(record => record.subjectId !== id));
  }, [setSubjects, setRecords]);

  const clearAllData = useCallback(() => {
    setSubjects([]);
    setRecords([]);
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

  const setTarget = useCallback((value: number) => {
    const clamped = Math.max(1, Math.min(100, Math.round(value)));
    setTargetPercentage(clamped);
  }, [setTargetPercentage]);

  const stats: AttendanceStats = useMemo(() => {
    const totalSubjects = subjects.length;
    const target = targetPercentage / 100;

    if (totalSubjects === 0) {
      return {
        totalSubjects: 0,
        overallPercentage: 0,
        attendanceLevel: 'poor',
        targetPercentage,
        calculations: {
          classesToReachTarget: 0,
          canSafelyMiss: 0,
          totalClasses: 0,
          totalAttended: 0
        }
      };
    }

    const totalClasses = subjects.reduce((sum, s) => sum + (s.classesHeld * (s.attendancePerClass || 1)), 0);
    const totalAttended = subjects.reduce((sum, s) => sum + (s.classesAttended * (s.attendancePerClass || 1)), 0);
    
    // Fix: Ensure proper percentage calculation with proper rounding
    const overallPercentage = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 10000) / 100 : 0;
    
    let attendanceLevel: AttendanceStats['attendanceLevel'] = 'poor';
    if (overallPercentage >= targetPercentage + 10) attendanceLevel = 'excellent';
    else if (overallPercentage >= targetPercentage) attendanceLevel = 'good';
    else if (overallPercentage >= targetPercentage - 15) attendanceLevel = 'needs-improvement';

    // Classes needed to reach the target, assuming all new classes are attended
    let classesToReachTarget = 0;
    if (overallPercentage < targetPercentage) {
      const targetAttended = target * totalClasses;
      if (totalAttended < targetAttended) {
        classesToReachTarget = target < 1
          ? Math.ceil((targetAttended - totalAttended) / (1 - target))
          : 0;
      }
    }

    // Classes that can be missed while staying at or above the target
    let canSafelyMiss = 0;
    if (overallPercentage >= targetPercentage) {
      const buffer = totalAttended - (target * totalClasses);
      canSafelyMiss = buffer > 0 ? Math.floor(buffer / target) : 0;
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
      targetPercentage,
      calculations,
    };
  }, [subjects, targetPercentage]);

  return {
    subjects,
    records,
    stats,
    targetPercentage,
    setTarget,
    addSubject,
    updateSubject,
    deleteSubject,
    markAttendance,
    clearAllData,
  };
}