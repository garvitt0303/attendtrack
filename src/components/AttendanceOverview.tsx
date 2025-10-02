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
      <div className="relative bg-gradient-to-br from-slate-100/80 via-blue-50/80 to-indigo-100/80 dark:from-gray-800/80 dark:via-slate-800/80 dark:to-indigo-900/80 backdrop-blur-sm rounded-2xl p-8 mb-8 text-center border border-white/30 dark:border-gray-600/50 shadow-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="relative z-10">
          <BarChart3 className="w-16 h-16 text-indigo-400 dark:text-indigo-500 mx-auto mb-4 animate-pulse group-hover:scale-110 transition-transform duration-300" />
          <p className="text-gray-700 dark:text-gray-300 font-medium">Add subjects to start tracking your attendance</p>
        </div>
      </div>
    );
  }

  const { calculations } = stats;

  return (
    <div className="space-y-4 mb-6">
      <div className={`relative rounded-xl p-6 shadow-xl ${getColorClasses()} overflow-hidden group hover:scale-[1.01] transition-all duration-300`}>
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-yellow-300 rounded-full blur-xl animate-bounce delay-500"></div>
        </div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <p className="text-white/90 text-xs font-medium mb-1 tracking-wide">Overall Attendance</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-bold text-white drop-shadow-lg">{stats.overallPercentage}%</span>
            </div>
            <p className="text-white/95 text-sm font-semibold mb-2 bg-white/10 px-2 py-1 rounded-full backdrop-blur-sm inline-block">{getStatusMessage()}</p>
            
            {/* Additional info based on attendance level */}
            {stats.overallPercentage >= stats.threshold && calculations.canSafelyMiss > 0 && (
              <p className="text-white/90 text-xs font-medium bg-white/10 px-2 py-1 rounded-lg backdrop-blur-sm">
                ✨ You can safely miss {calculations.canSafelyMiss} more classes
              </p>
            )}

            {stats.overallPercentage < stats.threshold && calculations.classesToReachTarget > 0 && (
              <p className="text-white/90 text-xs font-medium bg-white/10 px-2 py-1 rounded-lg backdrop-blur-sm">
                🎯 Need {calculations.classesToReachTarget} more classes to reach {stats.threshold}%
              </p>
            )}
          </div>
          <div className="opacity-80 group-hover:scale-105 transition-transform duration-300">
            <BarChart3 className="w-12 h-12 drop-shadow-lg" />
          </div>
        </div>
      </div>

      {/* Calculation Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="group relative bg-gradient-to-br from-orange-50/90 via-amber-50/90 to-yellow-50/90 dark:from-orange-900/30 dark:via-amber-900/30 dark:to-yellow-900/30 backdrop-blur-sm border border-orange-200/50 dark:border-orange-700/50 rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-1.5 mb-2">
              <Target className="w-4 h-4 text-orange-600 dark:text-orange-400 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-xs font-semibold text-orange-800 dark:text-orange-300">
              {stats.overallPercentage < stats.threshold ? `To Reach ${stats.threshold}%` : 'Safe to Miss'}
              </span>
            </div>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-0.5">
              {stats.overallPercentage < stats.threshold ? calculations.classesToReachTarget : calculations.canSafelyMiss}
            </p>
            <p className="text-xs text-orange-600/80 dark:text-orange-400/80 font-medium">
              {stats.overallPercentage < stats.threshold ? 'classes needed' : 'classes you can miss'}
            </p>
          </div>
        </div>
        
        <div className="group relative bg-gradient-to-br from-blue-50/90 via-indigo-50/90 to-purple-50/90 dark:from-blue-900/30 dark:via-indigo-900/30 dark:to-purple-900/30 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-1.5 mb-2">
              <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-xs font-semibold text-blue-800 dark:text-blue-300">Total Classes</span>
            </div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-0.5">
              {calculations.totalAttended}/{calculations.totalClasses}
            </p>
            <p className="text-xs text-blue-600/80 dark:text-blue-400/80 font-medium">attended/total classes</p>
          </div>
        </div>
      </div>
    </div>
  );
}