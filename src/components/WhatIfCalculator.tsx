import React, { useState } from 'react';
import { ArrowLeft, Minus, Plus, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';
import type { Subject, AttendanceStats } from '../types';

interface WhatIfCalculatorProps {
  subjects: Subject[];
  stats: AttendanceStats;
  onClose: () => void;
}

export function WhatIfCalculator({ subjects, stats, onClose }: WhatIfCalculatorProps) {
  const [classesToMiss, setClassesToMiss] = useState(0);
  const [classesToAttend, setClassesToAttend] = useState(0);
  const [calculatorMode, setCalculatorMode] = useState<'miss' | 'attend'>('miss');
  const [holdTimer, setHoldTimer] = useState<NodeJS.Timeout | null>(null);
  const [isHolding, setIsHolding] = useState(false);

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

  // Calculate what happens if user attends future classes
  const calculateAttendanceBoost = () => {
    if (subjects.length === 0) {
      return {
        currentPercentage: 0,
        newPercentage: 0,
        percentageIncrease: 0,
        currentAttended: 0,
        currentTotal: 0,
        newAttended: 0,
        newTotal: 0
      };
    }

    const currentTotal = stats.calculations.totalClasses;
    const currentAttended = stats.calculations.totalAttended;
    const currentPercentage = stats.overallPercentage;

    // When attending classes, both total and attended increase
    const newTotal = currentTotal + classesToAttend;
    const newAttended = currentAttended + classesToAttend; // Assuming all future classes are attended
    const newPercentage = newTotal > 0 ? Math.round((newAttended / newTotal) * 10000) / 100 : 0;
    
    const percentageIncrease = Math.round((newPercentage - currentPercentage) * 100) / 100;

    return {
      currentPercentage,
      newPercentage,
      percentageIncrease,
      currentAttended,
      currentTotal,
      newAttended,
      newTotal
    };
  };

  const whatIfData = calculatorMode === 'miss' ? calculateWhatIf() : calculateAttendanceBoost();

  const getImpactColor = () => {
    if (calculatorMode === 'miss') {
      const drop = whatIfData.percentageDrop || 0;
      if (drop === 0) return 'text-gray-600 dark:text-gray-400';
      if (drop < 2) return 'text-yellow-600 dark:text-yellow-400';
      if (drop < 5) return 'text-orange-600 dark:text-orange-400';
      return 'text-red-600 dark:text-red-400';
    } else {
      const increase = whatIfData.percentageIncrease || 0;
      if (increase === 0) return 'text-gray-600 dark:text-gray-400';
      if (increase < 2) return 'text-blue-600 dark:text-blue-400';
      if (increase < 5) return 'text-indigo-600 dark:text-indigo-400';
      return 'text-purple-600 dark:text-purple-400';
    }
  };

  const getImpactBg = () => {
    if (calculatorMode === 'miss') {
      const drop = whatIfData.percentageDrop || 0;
      if (drop === 0) return 'from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700';
      if (drop < 2) return 'from-yellow-50 to-amber-100 dark:from-yellow-900/20 dark:to-amber-900/20';
      if (drop < 5) return 'from-orange-50 to-red-100 dark:from-orange-900/20 dark:to-red-900/20';
      return 'from-red-50 to-pink-100 dark:from-red-900/20 dark:to-pink-900/20';
    } else {
      const increase = whatIfData.percentageIncrease || 0;
      if (increase === 0) return 'from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700';
      if (increase < 2) return 'from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20';
      if (increase < 5) return 'from-indigo-50 to-purple-100 dark:from-indigo-900/20 dark:to-purple-900/20';
      return 'from-purple-50 to-violet-100 dark:from-purple-900/20 dark:to-violet-900/20';
    }
  };

  const handleMouseDown = (mode: 'miss' | 'attend') => {
    setIsHolding(true);
    const timer = setTimeout(() => {
      if (mode === 'miss') {
        setClassesToMiss(0);
      } else {
        setClassesToAttend(0);
      }
      setIsHolding(false);
    }, 800); // Reset after 800ms of holding
    setHoldTimer(timer);
  };

  const handleMouseUp = () => {
    if (holdTimer) {
      clearTimeout(holdTimer);
      setHoldTimer(null);
    }
    setIsHolding(false);
  };

  const handleMouseLeave = () => {
    if (holdTimer) {
      clearTimeout(holdTimer);
      setHoldTimer(null);
    }
    setIsHolding(false);
  };
  if (subjects.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
          <div className="flex items-center p-3">
            <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-white/20 transition-colors duration-200">
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <h1 className="text-xl font-bold text-white">What If?</h1>
          </div>
        </div>
        
        <div className="p-4">
          <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg p-8 text-center shadow-lg border-2 border-orange-200 dark:border-orange-700">
              <AlertTriangle className="w-12 h-12 text-orange-500 dark:text-orange-400 mx-auto mb-4" />
              <p className="text-gray-700 dark:text-gray-300 font-semibold mb-1">No subjects added yet</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Add subjects to use the What If calculator</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
        <div className="flex items-center p-2">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-white/20 transition-colors duration-200">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-white">What If?</h1>
            <p className="text-xs text-indigo-100 font-medium">Plan your attendance strategy</p>
          </div>
        </div>
      </div>

      <div className="p-3">
        {/* Mode Toggle */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-3 mb-3 border-2 border-indigo-200 dark:border-indigo-700">
          <div className="flex bg-gradient-to-r from-gray-100 to-indigo-100 dark:from-gray-700 dark:to-indigo-900/30 rounded-md p-0.5">
            <button
              onClick={() => setCalculatorMode('miss')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md font-semibold text-xs transition-all duration-300 ${
                calculatorMode === 'miss'
                  ? 'bg-gradient-to-r from-rose-500 to-red-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-rose-500 dark:hover:text-rose-400'
              }`}
            >
              <TrendingDown className="w-3 h-3" />
              Miss Classes
            </button>
            <button
              onClick={() => setCalculatorMode('attend')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md font-semibold text-xs transition-all duration-300 ${
                calculatorMode === 'attend'
                  ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400'
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              Attend Classes
            </button>
          </div>
        </div>

        {/* Classes Selector */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 mb-4 border-2 border-purple-200 dark:border-purple-700">
            <p className="text-gray-700 dark:text-gray-300 mb-3 font-semibold text-center text-sm">
              {calculatorMode === 'miss' ? 'Classes to Miss' : 'Classes to Attend'}
            </p>
            <div className="flex items-center justify-center gap-4">
              <button 
                onMouseDown={() => handleMouseDown(calculatorMode)}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
                onTouchStart={() => handleMouseDown(calculatorMode)}
                onTouchEnd={handleMouseUp}
                onClick={() => {
                  if (!isHolding) {
                    if (calculatorMode === 'miss') {
                      setClassesToMiss(Math.max(0, classesToMiss - 1));
                    } else {
                      setClassesToAttend(Math.max(0, classesToAttend - 1));
                    }
                  }
                }}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
                  calculatorMode === 'miss'
                    ? 'border-2 border-rose-500 dark:border-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20'
                    : 'border-2 border-emerald-500 dark:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                }`}
              >
                <Minus className={`w-4 h-4 ${
                  calculatorMode === 'miss' 
                    ? 'text-rose-500 dark:text-rose-400' 
                    : 'text-emerald-600 dark:text-emerald-400'
                }`} />
              </button>
              <div className={`rounded-lg px-8 py-4 ${
                calculatorMode === 'miss'
                  ? 'bg-gradient-to-r from-rose-50 to-red-50 dark:from-rose-900/20 dark:to-red-900/20 border-2 border-rose-200 dark:border-rose-700'
                  : 'bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-2 border-emerald-200 dark:border-emerald-700'
              } relative`}>
                <span className={`text-3xl font-bold ${
                  calculatorMode === 'miss'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}>
                  {calculatorMode === 'miss' ? classesToMiss : classesToAttend}
                </span>
              <input
                type="number"
                inputMode="numeric"
                pattern="[0-9]*"
                min="0"
                max="999"
                value={calculatorMode === 'miss' ? classesToMiss : classesToAttend}
                onChange={(e) => {
                  const value = Math.max(0, Math.min(999, parseInt(e.target.value) || 0));
                  if (calculatorMode === 'miss') {
                    setClassesToMiss(value);
                  } else {
                    setClassesToAttend(value);
                  }
                }}
                className={`absolute inset-0 w-full h-full bg-transparent text-transparent caret-transparent focus:outline-none focus:ring-2 focus:ring-offset-1 rounded-lg touch-manipulation ${
                  calculatorMode === 'miss'
                    ? 'focus:ring-red-500'
                    : 'focus:ring-green-500'
                } cursor-text touch-manipulation`}
                style={{ 
                  fontSize: '16px',
                  color: 'transparent',
                  caretColor: 'transparent',
                  WebkitAppearance: 'none',
                  MozAppearance: 'textfield'
                }}
              />
              </div>
              <button 
                onClick={() => {
                  if (calculatorMode === 'miss') {
                    setClassesToMiss(classesToMiss + 1);
                  } else {
                    setClassesToAttend(classesToAttend + 1);
                  }
                }}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
                  calculatorMode === 'miss'
                    ? 'border-2 border-rose-500 dark:border-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20'
                    : 'border-2 border-emerald-500 dark:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                }`}
              >
                <Plus className={`w-4 h-4 ${
                  calculatorMode === 'miss' 
                    ? 'text-rose-500 dark:text-rose-400' 
                    : 'text-emerald-500 dark:text-emerald-400'
                }`} />
              </button>
            </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Current Attendance */}
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-2 border-emerald-200 dark:border-emerald-700 rounded-lg p-3 shadow-md">
            <div className="text-center">
              <p className="text-emerald-800 dark:text-emerald-300 font-bold text-xs mb-1">Current</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-0.5">{whatIfData.currentPercentage}%</p>
              <p className="text-xs text-emerald-600/80 dark:text-emerald-400/80 font-medium leading-tight">
                {whatIfData.currentAttended}/{whatIfData.currentTotal} classes
              </p>
            </div>
          </div>

          {/* After Missing */}
          <div className={`bg-gray-50 dark:bg-gray-800 border ${
            calculatorMode === 'miss' 
              ? 'border-2 border-orange-200 dark:border-orange-700 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20' 
              : 'border-2 border-blue-200 dark:border-blue-700 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20'
          } rounded-lg p-3 shadow-md`}>
            <div className="text-center">
              <p className={`font-bold text-xs mb-1 ${
                calculatorMode === 'miss'
                  ? 'text-orange-800 dark:text-orange-300'
                  : 'text-blue-800 dark:text-blue-300'
              }`}>
                {calculatorMode === 'miss' ? 'After Missing' : 'After Attending'}
              </p>
              <p className={`text-2xl font-bold mb-0.5 ${getImpactColor()}`}>{whatIfData.newPercentage}%</p>
              <p className={`text-xs font-medium opacity-80 leading-tight ${getImpactColor()}`}>
                {whatIfData.newAttended}/{whatIfData.newTotal} classes
              </p>
            </div>
          </div>
        </div>

        {/* Impact Summary */}
        <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border-2 ${
          calculatorMode === 'miss' 
            ? 'border-rose-200 dark:border-rose-700' 
            : 'border-emerald-200 dark:border-emerald-700'
        } hover:shadow-xl transition-all duration-200 hover:scale-[1.02]`}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-2">
              {calculatorMode === 'miss' ? (
                <TrendingDown className={`w-4 h-4 ${getImpactColor()}`} />
              ) : (
                <TrendingUp className={`w-4 h-4 ${getImpactColor()}`} />
              )}
              <p className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                {calculatorMode === 'miss' ? 'Your attendance will drop by' : 'Your attendance will increase by'}
              </p>
            </div>
            <div className="bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/20 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
              <p className={`text-3xl font-bold mb-1 ${getImpactColor()}`}>
                {calculatorMode === 'miss' 
                  ? (whatIfData.percentageDrop || 0).toFixed(2)
                  : (whatIfData.percentageIncrease || 0).toFixed(2)
                }%
              </p>
              {(calculatorMode === 'miss' ? classesToMiss : classesToAttend) === 0 && (
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  {calculatorMode === 'miss' ? 'No classes missed - no impact!' : 'No classes attended - no impact!'}
                </p>
              )}
              {calculatorMode === 'miss' && classesToMiss === 1 && (whatIfData.percentageDrop || 0) > 0 && (
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  Missing 1 class will reduce your percentage
                </p>
              )}
              {calculatorMode === 'miss' && classesToMiss > 1 && (
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  Missing {classesToMiss} classes will significantly impact your attendance
                </p>
              )}
              {calculatorMode === 'attend' && classesToAttend === 1 && (whatIfData.percentageIncrease || 0) > 0 && (
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  Attending 1 class will boost your percentage
                </p>
              )}
              {calculatorMode === 'attend' && classesToAttend > 1 && (
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  Attending {classesToAttend} classes will significantly boost your attendance
                </p>
              )}
            </div>
            
            {/* Warning messages */}
            {calculatorMode === 'miss' && whatIfData.newPercentage < 75 && whatIfData.currentPercentage >= 75 && (
              <div className="mt-3 p-2 bg-gradient-to-r from-red-100 to-rose-100 dark:from-red-900/30 dark:to-rose-900/30 border-2 border-red-300 dark:border-red-700 rounded-md shadow-sm">
                <p className="text-red-800 dark:text-red-300 font-semibold text-xs flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3" />
                  Warning: You'll drop below 75% attendance!
                </p>
              </div>
            )}
            
            {calculatorMode === 'miss' && whatIfData.newPercentage < 60 && (
              <div className="mt-3 p-2 bg-gradient-to-r from-red-200 to-rose-200 dark:from-red-900/50 dark:to-rose-900/50 border-2 border-red-400 dark:border-red-600 rounded-md shadow-md">
                <p className="text-red-900 dark:text-red-200 font-bold text-xs flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3" />
                  Critical: Attendance will be dangerously low!
                </p>
              </div>
            )}

            {/* Success messages for attendance boost */}
            {calculatorMode === 'attend' && whatIfData.newPercentage >= 75 && whatIfData.currentPercentage < 75 && (
              <div className="mt-3 p-2 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 border-2 border-blue-300 dark:border-blue-700 rounded-md shadow-sm">
                <p className="text-blue-800 dark:text-blue-300 font-semibold text-xs flex items-center gap-1.5">
                  <TrendingUp className="w-3 h-3" />
                  Great! You'll reach the 75% attendance target!
                </p>
              </div>
            )}

            {calculatorMode === 'attend' && whatIfData.newPercentage >= 85 && (
              <div className="mt-3 p-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border-2 border-indigo-300 dark:border-indigo-700 rounded-md shadow-md">
                <p className="text-indigo-800 dark:text-indigo-300 font-bold text-xs flex items-center gap-1.5">
                  <TrendingUp className="w-3 h-3" />
                  Excellent! You'll achieve outstanding attendance!
                </p>
              </div>
            )}

            {/* Show skip classes info for attend mode when above 75% */}
            {calculatorMode === 'attend' && whatIfData.newPercentage >= 75 && whatIfData.canSkipAfter75 > 0 && (
              <div className="mt-3 p-3 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 border-2 border-emerald-300 dark:border-emerald-700 rounded-md shadow-md">
                <p className="text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center gap-1.5 mb-1">
                  <TrendingUp className="w-3 h-3" />
                  Bonus: After attending these classes
                </p>
                <p className="text-emerald-700 dark:text-emerald-400 font-semibold text-xs">
                  You'll be able to skip {whatIfData.canSkipAfter75} classes while staying above 75%
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}