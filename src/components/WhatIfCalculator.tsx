import React, { useState } from 'react';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import type { Subject, AttendanceStats } from '../types';

interface WhatIfCalculatorProps {
  subjects: Subject[];
  stats: AttendanceStats;
  onClose: () => void;
}

export function WhatIfCalculator({ subjects, stats, onClose }: WhatIfCalculatorProps) {
  const [classesToMiss, setClassesToMiss] = useState(0);

  const calculateWhatIf = () => {
    const currentTotal = stats.calculations.totalClasses;
    const currentAttended = stats.calculations.totalAttended;
    const newTotal = currentTotal + classesToMiss;
    const newPercentage = newTotal > 0 ? Math.round((currentAttended / newTotal) * 10000) / 100 : 0;

    return {
      currentPercentage: stats.overallPercentage,
      newPercentage,
      percentageDrop: Math.round((stats.overallPercentage - newPercentage) * 100) / 100
    };
  };

  const whatIfData = calculateWhatIf();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950">
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-xl border-b">
        <div className="flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-indigo-600" />
          </button>
          <h1 className="text-xl font-bold">What If Calculator</h1>
        </div>
      </div>
      <div className="p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-4">
          <p className="text-center mb-4 font-semibold">Classes to Miss</p>
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => setClassesToMiss(Math.max(0, classesToMiss - 1))}
              className="w-12 h-12 rounded-lg border-2 border-indigo-600 flex items-center justify-center"
            >
              <Minus className="w-5 h-5 text-indigo-600" />
            </button>
            <input
              type="number"
              min="0"
              value={classesToMiss}
              onChange={(e) => setClassesToMiss(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-24 text-center text-4xl font-bold bg-transparent"
            />
            <button
              onClick={() => setClassesToMiss(classesToMiss + 1)}
              className="w-12 h-12 rounded-lg border-2 border-indigo-600 flex items-center justify-center"
            >
              <Plus className="w-5 h-5 text-indigo-600" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
            <p className="text-sm mb-1">Current</p>
            <p className="text-3xl font-bold text-green-600">{whatIfData.currentPercentage}%</p>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg text-center">
            <p className="text-sm mb-1">After Missing</p>
            <p className="text-3xl font-bold text-orange-600">{whatIfData.newPercentage}%</p>
          </div>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg text-center">
          <p className="text-sm mb-1">Your attendance will drop by</p>
          <p className="text-3xl font-bold text-red-600">{whatIfData.percentageDrop}%</p>
          {whatIfData.newPercentage < stats.threshold && whatIfData.currentPercentage >= stats.threshold && (
            <p className="text-xs text-red-600 mt-2">Warning: You'll drop below {stats.threshold}% attendance!</p>
          )}
        </div>
      </div>
    </div>
  );
}
