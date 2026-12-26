import React from 'react';
import { BarChart3, Target, Pencil, Check } from 'lucide-react';
import type { AttendanceStats } from '../types';

interface AttendanceOverviewProps {
  stats: AttendanceStats;
  onChangeTarget: (value: number) => void;
}

export function AttendanceOverview({ stats, onChangeTarget }: AttendanceOverviewProps) {
  const [editingTarget, setEditingTarget] = React.useState(false);
  const [draftTarget, setDraftTarget] = React.useState(String(stats.targetPercentage));
  const target = stats.targetPercentage;

  const startEditing = () => {
    setDraftTarget(String(stats.targetPercentage));
    setEditingTarget(true);
  };

  const saveTarget = () => {
    const value = parseInt(draftTarget, 10);
    if (!isNaN(value)) {
      onChangeTarget(value);
    }
    setEditingTarget(false);
  };
  const getStatusMessage = () => {
    switch (stats.attendanceLevel) {
      case 'excellent': return 'Excellent!';
      case 'good': return 'Good work!';
      case 'needs-improvement': return 'Needs improvement!';
      case 'poor': return 'Critical — act now!';
    }
  };

  const getColorClasses = () => {
    return 'bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 dark:from-indigo-700 dark:via-purple-700 dark:to-blue-700 text-white';
  };

  if (stats.totalSubjects === 0) {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-8 mb-8 text-center border border-indigo-200 dark:border-indigo-700 shadow-lg">
          <BarChart3 className="w-16 h-16 text-indigo-400 dark:text-indigo-500 mx-auto mb-4" />
          <p className="text-gray-700 dark:text-gray-300 font-medium">Add subjects to start tracking your attendance</p>
      </div>
    );
  }

  const { calculations } = stats;

  return (
    <div className="space-y-4 mb-6">
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 dark:from-indigo-700 dark:via-purple-700 dark:to-blue-700 rounded-lg p-6 shadow-lg text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-indigo-100 text-sm font-medium mb-1">Overall Attendance</p>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-3xl font-bold text-white">{stats.overallPercentage}%</span>
            </div>
            <p className="text-indigo-100 text-sm font-medium mb-2">{getStatusMessage()}</p>
            
            {/* Additional info based on attendance level */}
            {stats.overallPercentage >= target && calculations.canSafelyMiss > 0 && (
              <p className="text-indigo-100 text-xs font-medium bg-white/20 px-2 py-1 rounded backdrop-blur-sm">
                ✨ You can safely miss {calculations.canSafelyMiss} more {calculations.canSafelyMiss === 1 ? 'class' : 'classes'}
              </p>
            )}
          
            {stats.overallPercentage < target && calculations.classesToReachTarget > 0 && (
              <p className="text-indigo-100 text-xs font-medium bg-white/20 px-2 py-1 rounded backdrop-blur-sm">
                🎯 Attend {calculations.classesToReachTarget} more {calculations.classesToReachTarget === 1 ? 'class' : 'classes'} to reach {target}%
              </p>
            )}

            <div className="mt-3">
              {editingTarget ? (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="100"
                    value={draftTarget}
                    onChange={(e) => setDraftTarget(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveTarget();
                      if (e.key === 'Escape') setEditingTarget(false);
                    }}
                    autoFocus
                    className="w-20 px-2 py-1.5 rounded-lg bg-white/20 backdrop-blur-sm border-2 border-white/40 text-white font-bold text-sm focus:outline-none focus:border-white text-center"
                  />
                  <span className="text-indigo-100 text-xs font-semibold">% target</span>
                  <button
                    onClick={saveTarget}
                    className="p-1.5 rounded-lg bg-white/25 hover:bg-white/40 transition-colors"
                    aria-label="Save target"
                  >
                    <Check className="w-4 h-4 text-white" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={startEditing}
                  className="inline-flex items-center gap-1.5 text-indigo-100 text-xs font-semibold bg-white/20 hover:bg-white/30 px-2.5 py-1.5 rounded-lg transition-colors duration-200 active:scale-95"
                >
                  <Target className="w-3.5 h-3.5" />
                  Target: {target}%
                  <Pencil className="w-3 h-3 opacity-75" />
                </button>
              )}
            </div>
          </div>
          <div>
            <BarChart3 className="w-12 h-12 text-indigo-200" />
          </div>
        </div>
      </div>

      {/* Calculation Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border-2 border-orange-200 dark:border-orange-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <span className="text-xs font-semibold text-orange-800 dark:text-orange-300">
              {stats.overallPercentage < target ? `To reach ${target}%` : 'Safe to miss'}
              </span>
            </div>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-0.5">
              {stats.overallPercentage < target ? calculations.classesToReachTarget : calculations.canSafelyMiss}
            </p>
            <p className="text-xs text-orange-600/80 dark:text-orange-400/80 font-medium">
              {stats.overallPercentage < target ? 'classes needed' : 'classes you can miss'}
            </p>
        </div>
        
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-200 dark:border-blue-700 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-200">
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