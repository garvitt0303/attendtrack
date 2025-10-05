import React from 'react';
import { BarChart3, Target, Shield } from 'lucide-react';
import type { AttendanceStats } from '../types';

interface AttendanceOverviewProps {
  stats: AttendanceStats;
}

export function AttendanceOverview({ stats }: AttendanceOverviewProps) {
  const getStatusMessage = () => {
    switch (stats.attendanceLevel) {
      case 'excellent': return 'Excellent!';
      case 'good': return 'Good work!';
      case 'needs-improvement': return 'Needs improvement!';
      case 'poor': return 'Critical - improve now!';
    }
  };

  const getColorClasses = () => {
    return 'bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 dark:from-indigo-700 dark:via-purple-700 dark:to-blue-700 text-white';
  };

  if (stats.totalSubjects === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-8 mb-8 text-center border border-gray-200 dark:border-gray-700 shadow-sm">
          <BarChart3 className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <p className="text-gray-700 dark:text-gray-300 font-medium">Add subjects to start tracking your attendance</p>
      </div>
    );
  }

  const { calculations } = stats;

  return (
    <div className="space-y-4 mb-6">
      <div className="bg-blue-600 dark:bg-blue-700 rounded-lg p-6 shadow-sm text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Overall Attendance</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-bold text-white">{stats.overallPercentage}%</span>
            </div>
            <p className="text-blue-100 text-sm font-medium mb-2">{getStatusMessage()}</p>
            
            {/* Additional info based on attendance level */}
            {stats.overallPercentage >= 75 && calculations.canSafelyMiss > 0 && (
              <p className="text-blue-100 text-xs font-medium bg-blue-700/50 px-2 py-1 rounded">
                ✨ You can safely miss {calculations.canSafelyMiss} more classes
              </p>
            )}
          
            {stats.overallPercentage < 75 && calculations.classesToReach75 > 0 && (
              <p className="text-blue-100 text-xs font-medium bg-blue-700/50 px-2 py-1 rounded">
                🎯 Need {calculations.classesToReach75} more classes to reach 75%
              </p>
            )}
          </div>
          <div>
            <BarChart3 className="w-12 h-12 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Calculation Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <span className="text-xs font-semibold text-orange-800 dark:text-orange-300">
              {stats.overallPercentage < 75 ? 'To Reach 75%' : 'Safe to Miss'}
              </span>
            </div>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-0.5">
              {stats.overallPercentage < 75 ? calculations.classesToReach75 : calculations.canSafelyMiss}
            </p>
            <p className="text-xs text-orange-600/80 dark:text-orange-400/80 font-medium">
              {stats.overallPercentage < 75 ? 'classes needed' : 'classes you can miss'}
            </p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-semibold text-blue-800 dark:text-blue-300">Total Classes</span>
            </div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-0.5">
              {calculations.totalAttended}/{calculations.totalClasses}
            </p>
            <p className="text-xs text-blue-600/80 dark:text-blue-400/80 font-medium">attended/total classes</p>
        </div>
      </div>
    </div>
  );
}