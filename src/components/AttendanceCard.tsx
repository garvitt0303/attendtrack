import React from 'react';
import { Check, X, ChevronRight } from 'lucide-react';
import type { Subject } from '../types';

interface AttendanceCardProps {
  subject: Subject;
  targetPercentage: number;
  onMarkPresent: () => void;
  onMarkAbsent: () => void;
  onClick: () => void;
}

export function AttendanceCard({ subject, targetPercentage, onMarkPresent, onMarkAbsent, onClick }: AttendanceCardProps) {
  // Calculate actual attendance points considering attendance per class
  const attendancePerClass = subject.attendancePerClass || 1;
  const totalClassPoints = subject.classesHeld * attendancePerClass;
  const totalAttendedPoints = subject.classesAttended * attendancePerClass;
  const percentage = totalClassPoints > 0 ? Math.round((totalAttendedPoints / totalClassPoints) * 10000) / 100 : 0;
  
  const getColorClasses = () => {
    if (percentage >= targetPercentage) return 'bg-gradient-to-r from-emerald-500 to-green-500';
    if (percentage >= targetPercentage - 15) return 'bg-gradient-to-r from-amber-500 to-orange-500';
    return 'bg-gradient-to-r from-rose-500 to-red-500';
  };

  const getStatusIcon = () => {
    if (percentage >= targetPercentage) return <Check className="w-4 h-4 text-white bg-emerald-500 rounded-full p-0.5" />;
    if (percentage >= targetPercentage - 15) return null;
    return <X className="w-4 h-4 text-white bg-rose-500 rounded-full p-0.5" />;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-4 hover:shadow-lg transition-all duration-200 hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-2">
        <button 
          onClick={onClick}
          className="flex items-center flex-1 text-left min-w-0"
        >
          <span
            className="w-3 h-3 rounded-full mr-2 flex-shrink-0"
            style={{ backgroundColor: subject.color || '#6366f1' }}
          />
          <h3 className="font-semibold text-base text-gray-900 dark:text-gray-100 truncate">{subject.name}</h3>
          <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500 ml-auto flex-shrink-0" />
        </button>
        <div className="ml-3">
          {getStatusIcon()}
        </div>
      </div>
      
      {subject.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 truncate">{subject.description}</p>
      )}
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <div className="flex justify-between text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
            <span className="text-base font-bold text-gray-900 dark:text-gray-100">{percentage}%</span>
            <span className="text-xs opacity-75">out of {subject.classesHeld} classes</span>
          </div>
          <div className="relative w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 shadow-inner">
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
          className="flex-1 bg-gradient-to-r from-rose-50 to-red-50 dark:from-red-900/20 dark:to-rose-900/20 text-red-700 dark:text-red-400 py-2.5 px-3 rounded-lg font-medium text-sm hover:from-rose-100 hover:to-red-100 dark:hover:from-red-900/30 dark:hover:to-rose-900/30 transition-all duration-200 border-2 border-red-200 dark:border-red-700 hover:border-red-300 dark:hover:border-red-600 hover:shadow-md"
        >
          Mark Absent
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMarkPresent();
          }}
          className="flex-1 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-green-900/20 dark:to-emerald-900/20 text-green-700 dark:text-green-400 py-2.5 px-3 rounded-lg font-medium text-sm hover:from-emerald-100 hover:to-green-100 dark:hover:from-green-900/30 dark:hover:to-emerald-900/30 transition-all duration-200 border-2 border-green-200 dark:border-green-700 hover:border-green-300 dark:hover:border-green-600 hover:shadow-md"
        >
          Mark Present
        </button>
      </div>
    </div>
  );
}