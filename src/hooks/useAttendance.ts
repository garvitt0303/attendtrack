import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Subject, AttendanceRecord, AttendanceStats, AttendanceCalculations } from '../types';
import { SUBJECT_COLORS } from '../types';

export function useAttendance() {
  const [storedSubjects, setStoredSubjects] = useLocalStorage<Subject[]>('attendance-subjects', []);
  const [storedRecords, setStoredRecords] = useLocalStorage<AttendanceRecord[]>('attendance-records', []);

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
    
    if (totalSubjects === 0) {
      return {
        totalSubjects: 0,
        overallPercentage: 0,
        attendanceLevel: 'poor',
        calculations: {
          classesToReach75: 0,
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
    if (overallPercentage >= 85) attendanceLevel = 'excellent';
    else if (overallPercentage >= 75) attendanceLevel = 'good';
    else if (overallPercentage >= 60) attendanceLevel = 'needs-improvement';

    // Fix: Calculate classes needed to reach 75% - corrected formula
    let classesToReach75 = 0;
    if (overallPercentage < 75) {
      // To reach 75%: (totalAttended + attendedInNewClasses) / (totalClasses + newClasses) = 0.75
      // Assuming all new classes are attended: (totalAttended + x) / (totalClasses + x) = 0.75
      // Solving: totalAttended + x = 0.75 * (totalClasses + x)
      // totalAttended + x = 0.75 * totalClasses + 0.75 * x
      // x - 0.75 * x = 0.75 * totalClasses - totalAttended
      // 0.25 * x = 0.75 * totalClasses - totalAttended
      // x = (0.75 * totalClasses - totalAttended) / 0.25
      const targetAttended = 0.75 * totalClasses;
      if (totalAttended < targetAttended) {
        classesToReach75 = Math.ceil((targetAttended - totalAttended) / 0.25);
      }
    }

    // Fix: Calculate classes that can be safely missed - corrected formula
    let canSafelyMiss = 0;
    if (overallPercentage >= 75) {
      // To maintain 75%: totalAttended / (totalClasses + missedClasses) >= 0.75
      // Solving: totalAttended >= 0.75 * (totalClasses + x)
      // totalAttended >= 0.75 * totalClasses + 0.75 * x
      // totalAttended - 0.75 * totalClasses >= 0.75 * x
      // x <= (totalAttended - 0.75 * totalClasses) / 0.75
      const buffer = totalAttended - (0.75 * totalClasses);
      canSafelyMiss = buffer > 0 ? Math.floor(buffer / 0.75) : 0;
    }

    const calculations: AttendanceCalculations = {
      classesToReach75,
      canSafelyMiss,
      totalClasses,
      totalAttended
    };

    return {
      totalSubjects,
      overallPercentage,
      attendanceLevel,
      calculations,
    };
  }, [subjects]);

  return {
    subjects,
    records,
    stats,
    addSubject,
    updateSubject,
    deleteSubject,
    markAttendance,
  };
}