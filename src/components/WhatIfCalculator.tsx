import React, { useState } from 'react';
import { ArrowLeft, Minus, Plus, AlertTriangle, TrendingDown } from 'lucide-react';
import type { Subject, AttendanceStats } from '../types';

interface WhatIfCalculatorProps {
  subjects: Subject[];
  stats: AttendanceStats;
  onClose: () => void;
}

export function WhatIfCalculator({ subjects, stats, onClose }: WhatIfCalculatorProps) {
  const [classesToMiss, setClassesToMiss] = useState(0);

  // Calculate what happens if user misses classes
  const calculateWhatIf = () => {
    if (subjects.length === 0) {
      return {
        currentPercentage: 0,
        newPercentage: 0,
        percentageDrop: 0,
        currentAttended: 0,
        currentTotal: 0,
        newAttended: 0,
        newTotal: 0
      };
    }

    const currentTotal = stats.calculations.totalClasses;
    const currentAttended = stats.calculations.totalAttended;
    const currentPercentage = stats.overallPercentage;

    // When missing classes, total classes increase but attended stays same
    const newTotal = currentTotal + classesToMiss;
    const newAttended = currentAttended; // Attended doesn't change when missing
    const newPercentage = newTotal > 0 ? Math.round((newAttended / newTotal) * 10000) / 100 : 0;
    
    const percentageDrop = Math.round((currentPercentage - newPercentage) * 100) / 100;

    return {
      currentPercentage,
      newPercentage,
      percentageDrop,
      currentAttended,
      currentTotal,
      newAttended,
      newTotal
    };
  };

  const whatIfData = calculateWhatIf();

  const getImpactColor = () => {
    if (whatIfData.percentageDrop === 0) return 'text-gray-600 dark:text-gray-400';
    if (whatIfData.percentageDrop < 2) return 'text-yellow-600 dark:text-yellow-400';
    if (whatIfData.percentageDrop < 5) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getImpactBg = () => {
    if (whatIfData.percentageDrop === 0) return 'from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700';
    if (whatIfData.percentageDrop < 2) return 'from-yellow-50 to-amber-100 dark:from-yellow-900/20 dark:to-amber-900/20';
    if (whatIfData.percentageDrop < 5) return 'from-orange-50 to-red-100 dark:from-orange-900/20 dark:to-red-900/20';
    return 'from-red-50 to-pink-100 dark:from-red-900/20 dark:to-pink-900/20';
  };

  if (subjects.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-500">
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-xl border-b border-white/20 dark:border-gray-700/50">
          <div className="flex items-center p-3">
            <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
              <ArrowLeft className="w-5 h-5 text-red-600 dark:text-red-400 drop-shadow-sm" />
            </button>
            <h1 className="text-xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">What If?</h1>
          </div>
        </div>
        
        <div className="p-4">
          <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 text-center shadow-lg border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <AlertTriangle className="w-12 h-12 text-red-400 dark:text-red-500 mx-auto mb-4 animate-pulse group-hover:scale-110 transition-transform duration-300" />
              <p className="text-gray-700 dark:text-gray-300 font-semibold mb-1">No subjects added yet</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Add subjects to use the What If calculator</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-500">
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-xl border-b border-white/20 dark:border-gray-700/50">
        <div className="flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
            <ArrowLeft className="w-5 h-5 text-red-600 dark:text-red-400 drop-shadow-sm" />
          </button>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">What If?</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">See how missing classes affects your attendance</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Classes to Miss Selector */}
        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-6 border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-orange-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <p className="text-gray-700 dark:text-gray-300 mb-4 font-semibold text-center">Classes to Miss</p>
            <div className="flex items-center justify-center gap-6">
              <button 
                onClick={() => setClassesToMiss(Math.max(0, classesToMiss - 1))}
                className="w-12 h-12 rounded-xl border-2 border-red-600 dark:border-red-400 flex items-center justify-center hover:bg-gradient-to-br hover:from-red-50 hover:to-pink-50 dark:hover:from-red-900/20 dark:hover:to-pink-900/20 hover:scale-110 active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <Minus className="w-5 h-5 text-red-600 dark:text-red-400" />
              </button>
              <div className="bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 rounded-xl px-8 py-4 shadow-inner">
                <span className="text-5xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">{classesToMiss}</span>
              </div>
              <button 
                onClick={() => setClassesToMiss(classesToMiss + 1)}
                className="w-12 h-12 rounded-xl border-2 border-red-600 dark:border-red-400 flex items-center justify-center hover:bg-gradient-to-br hover:from-red-50 hover:to-pink-50 dark:hover:from-red-900/20 dark:hover:to-pink-900/20 hover:scale-110 active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <Plus className="w-5 h-5 text-red-600 dark:text-red-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Current Attendance */}
          <div className="relative bg-gradient-to-br from-green-50/90 via-emerald-50/90 to-teal-50/90 dark:from-green-900/30 dark:via-emerald-900/30 dark:to-teal-900/30 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 text-center">
              <p className="text-green-800 dark:text-green-300 font-bold text-sm mb-2">Current Attendance</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">{whatIfData.currentPercentage}%</p>
              <p className="text-xs text-green-600/80 dark:text-green-400/80 font-medium">
                {whatIfData.currentAttended}/{whatIfData.currentTotal} classes
              </p>
            </div>
          </div>

          {/* After Missing */}
          <div className={`relative bg-gradient-to-br ${getImpactBg()} backdrop-blur-sm border border-orange-200/50 dark:border-orange-700/50 rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden group`}>
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 text-center">
              <p className="text-orange-800 dark:text-orange-300 font-bold text-sm mb-2">After Missing</p>
              <p className={`text-3xl font-bold mb-1 ${getImpactColor()}`}>{whatIfData.newPercentage}%</p>
              <p className={`text-xs font-medium opacity-80 ${getImpactColor()}`}>
                {whatIfData.newAttended}/{whatIfData.newTotal} classes
              </p>
            </div>
          </div>
        </div>

        {/* Impact Summary */}
        <div className={`relative bg-gradient-to-br ${getImpactBg()} backdrop-blur-sm rounded-xl shadow-lg p-6 border border-red-200/50 dark:border-red-700/50 hover:shadow-xl transition-all duration-300 overflow-hidden group`}>
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <TrendingDown className={`w-6 h-6 ${getImpactColor()} group-hover:scale-110 transition-transform duration-300`} />
              <p className="text-gray-700 dark:text-gray-300 font-semibold">Your attendance will drop by</p>
            </div>
            <div className="bg-white/50 dark:bg-gray-800/50 rounded-xl p-4 backdrop-blur-sm shadow-inner">
              <p className={`text-5xl font-bold mb-2 ${getImpactColor()}`}>
                {whatIfData.percentageDrop.toFixed(2)}%
              </p>
              {classesToMiss === 0 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  No classes missed - no impact!
                </p>
              )}
              {classesToMiss === 1 && whatIfData.percentageDrop > 0 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Missing 1 class will reduce your percentage
                </p>
              )}
              {classesToMiss > 1 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  Missing {classesToMiss} classes will significantly impact your attendance
                </p>
              )}
            </div>
            
            {/* Warning messages */}
            {whatIfData.newPercentage < 75 && whatIfData.currentPercentage >= 75 && (
              <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg">
                <p className="text-red-800 dark:text-red-300 font-semibold text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Warning: You'll drop below 75% attendance!
                </p>
              </div>
            )}
            
            {whatIfData.newPercentage < 60 && (
              <div className="mt-4 p-3 bg-red-200 dark:bg-red-900/50 border border-red-400 dark:border-red-600 rounded-lg">
                <p className="text-red-900 dark:text-red-200 font-bold text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Critical: Attendance will be dangerously low!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}