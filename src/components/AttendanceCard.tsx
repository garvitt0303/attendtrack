import React from 'react';
import { Check, X, ChevronRight } from 'lucide-react';
import type { Subject } from '../types';

interface AttendanceCardProps {
  subject: Subject;
  onMarkPresent: () => void;
  onMarkAbsent: () => void;
  onClick: () => void;
}

export function AttendanceCard({ subject, onMarkPresent, onMarkAbsent, onClick }: AttendanceCardProps) {
  // Calculate actual attendance points considering attendance per class
  const attendancePerClass = subject.attendancePerClass || 1;
  const totalClassPoints = subject.classesHeld * attendancePerClass;
  const totalAttendedPoints = subject.classesAttended * attendancePerClass;
  const percentage = totalClassPoints > 0 ? Math.round((totalAttendedPoints / totalClassPoints) * 10000) / 100 : 0;
  
  const getColorClasses = () => {
    if (percentage >= 75) return 'bg-green-500';
    if (percentage >= 60) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getStatusIcon = () => {
    if (percentage >= 75) return <Check className="w-4 h-4 text-white bg-green-500 rounded-full p-0.5" />;
    if (percentage >= 60) return null;
    return <X className="w-4 h-4 text-white bg-red-500 rounded-full p-0.5" />;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-2">
        <button 
          onClick={onClick}
          className="flex items-center flex-1 text-left"
        >
          <h3 className="font-semibold text-base text-gray-900 dark:text-gray-100">{subject.name}</h3>
          <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500 ml-auto" />
        </button>
        <div className="ml-3">
          {getStatusIcon()}
        </div>
      </div>
      
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <div className="flex justify-between text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
            <span className="text-base font-bold text-gray-900 dark:text-gray-100">{percentage}%</span>
            <span className="text-xs opacity-75">out of {subject.classesHeld} classes</span>
          </div>
          <div className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div 
              className={`h-2.5 rounded-full ${getColorClasses()} transition-all duration-300`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        </div>
        <div className="ml-4 text-center">
          <div className="text-xl font-bold text-gray-900 dark:text-gray-100">{subject.classesAttended}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">attended</div>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMarkAbsent();
          }}
          className="flex-1 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 py-2.5 px-3 rounded-lg font-medium text-sm hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors duration-200 border border-red-200 dark:border-red-700"
        >
          Mark Absent
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMarkPresent();
          }}
          className="flex-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 py-2.5 px-3 rounded-lg font-medium text-sm hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-200 border border-green-200 dark:border-green-700"
        >
          Mark Present
        </button>
      </div>
    </div>
  );
}