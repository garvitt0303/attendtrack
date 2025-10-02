import React from 'react';
import { Check, X, ChevronRight } from 'lucide-react';
import type { Subject } from '../types';

interface AttendanceCardProps {
  subject: Subject;
  threshold: number;
  onMarkPresent: () => void;
  onMarkAbsent: () => void;
  onClick: () => void;
}

export function AttendanceCard({ subject, threshold, onMarkPresent, onMarkAbsent, onClick }: AttendanceCardProps) {
  // Calculate actual attendance points considering attendance per class
  const attendancePerClass = subject.attendancePerClass || 1;
  const totalClassPoints = subject.classesHeld * attendancePerClass;
  const totalAttendedPoints = subject.classesAttended * attendancePerClass;
  const percentage = totalClassPoints > 0 ? Math.round((totalAttendedPoints / totalClassPoints) * 10000) / 100 : 0;

  const needsImprovementThreshold = Math.max(threshold - 15, 0);

  const getColorClasses = () => {
    if (percentage >= threshold) return 'bg-green-500';
    if (percentage >= needsImprovementThreshold) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getStatusIcon = () => {
    if (percentage >= threshold) return <Check className="w-4 h-4 text-white bg-green-500 rounded-full p-0.5" />;
    if (percentage >= needsImprovementThreshold) return null;
    return <X className="w-4 h-4 text-white bg-red-500 rounded-full p-0.5" />;
  };

  return (
    <div className="group relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-md border border-white/20 dark:border-gray-700/50 p-4 hover:shadow-lg hover:shadow-indigo-500/10 hover:scale-[1.01] transition-all duration-300 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Content */}
      <div className="relative z-10">
      <div className="flex items-center justify-between mb-2">
        <button 
          onClick={onClick}
          className="flex items-center flex-1 text-left group-hover:translate-x-0.5 transition-transform duration-300"
        >
          <h3 className="font-semibold text-base text-gray-900 dark:text-gray-100 bg-gradient-to-r from-gray-900 to-indigo-700 dark:from-gray-100 dark:to-indigo-300 bg-clip-text">{subject.name}</h3>
          <ChevronRight className="w-4 h-4 text-indigo-400 dark:text-indigo-500 ml-auto group-hover:translate-x-0.5 transition-transform duration-300" />
        </button>
        <div className="ml-3 transform group-hover:scale-110 transition-transform duration-300">
          {getStatusIcon()}
        </div>
      </div>
      
      <div className="flex items-center justify-between mb-3">
        <div className="flex-1">
          <div className="flex justify-between text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">
            <span className="text-base font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{percentage}%</span>
            <span className="text-xs opacity-75">out of {subject.classesHeld} classes</span>
          </div>
          {/* New animated progress bar */}
          <div className="relative w-full bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full h-2.5 overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
            <div 
              className={`relative h-2.5 rounded-full ${getColorClasses()} transition-all duration-700 ease-out shadow-md`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent rounded-full"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-white/20 rounded-full"></div>
              {percentage > 10 && (
                <div className="absolute right-0.5 top-0 bottom-0 w-0.5 bg-white/40 rounded-full animate-pulse"></div>
              )}
            </div>
          </div>
        </div>
        <div className="ml-4 text-center transform group-hover:scale-105 transition-transform duration-300">
          <div className="text-xl font-bold bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent">{subject.classesAttended}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">attended</div>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMarkAbsent();
          }}
          className="flex-1 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 text-red-700 dark:text-red-400 py-2.5 px-3 rounded-lg font-medium text-sm hover:from-red-100 hover:to-pink-100 dark:hover:from-red-900/30 dark:hover:to-pink-900/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-red-200/50 dark:border-red-700/50 shadow-sm"
        >
          Mark Absent
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMarkPresent();
          }}
          className="flex-1 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 text-green-700 dark:text-green-400 py-2.5 px-3 rounded-lg font-medium text-sm hover:from-green-100 hover:to-emerald-100 dark:hover:from-green-900/30 dark:hover:to-emerald-900/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-green-200/50 dark:border-green-700/50 shadow-sm"
        >
          Mark Present
        </button>
      </div>
      </div>
    </div>
  );
}