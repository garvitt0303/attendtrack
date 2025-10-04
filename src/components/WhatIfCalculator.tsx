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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-500">
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-xl border-b border-white/20 dark:border-gray-700/50">
          <div className="flex items-center p-3">
            <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
              <ArrowLeft className="w-5 h-5 text-indigo-600 dark:text-indigo-400 drop-shadow-sm" />
            </button>
            <h1 className="text-xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">What If?</h1>
          </div>
        </div>
        
        <div className="p-4">
          <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 text-center shadow-lg border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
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
        <div className="flex items-center p-2">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
            <ArrowLeft className="w-5 h-5 text-indigo-600 dark:text-indigo-400 drop-shadow-sm" />
          </button>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">What If?</h1>
            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Plan your attendance strategy</p>
          </div>
        </div>
      </div>

      <div className="p-3">
        {/* Mode Toggle */}
        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-md p-3 mb-3 border border-white/20 dark:border-gray-700/50">
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-md p-0.5">
            <button
              onClick={() => setCalculatorMode('miss')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md font-semibold text-xs transition-all duration-300 ${
                calculatorMode === 'miss'
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400'
              }`}
            >
              <TrendingDown className="w-3 h-3" />
              Miss Classes
            </button>
            <button
              onClick={() => setCalculatorMode('attend')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md font-semibold text-xs transition-all duration-300 ${
                calculatorMode === 'attend'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400'
              }`}
            >
              <TrendingUp className="w-3 h-3" />
              Attend Classes
            </button>
          </div>
        </div>

        {/* Classes Selector */}
        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-md p-4 mb-4 border border-white/20 dark:border-gray-700/50 hover:shadow-lg transition-all duration-300 overflow-hidden group">
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
            calculatorMode === 'miss' 
              ? 'bg-gradient-to-br from-red-500/5 via-orange-500/5 to-pink-500/5' 
              : 'bg-gradient-to-br from-green-500/5 via-emerald-500/5 to-teal-500/5'
          }`}></div>
          <div className="relative z-10">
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
                className={`relative w-10 h-10 rounded-lg border-2 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm hover:shadow-md ${
                  calculatorMode === 'miss'
                    ? 'border-red-600 dark:border-red-400 hover:bg-gradient-to-br hover:from-red-50 hover:to-pink-50 dark:hover:from-red-900/20 dark:hover:to-pink-900/20'
                    : 'border-indigo-600 dark:border-indigo-400 hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20'
                } ${isHolding ? 'animate-pulse scale-95' : ''}`}
              >
                {isHolding && (
                  <div className={`absolute inset-0 rounded-lg border-2 ${
                    calculatorMode === 'miss' 
                      ? 'border-red-400 bg-red-100/50 dark:border-red-500 dark:bg-red-900/30' 
                      : 'border-indigo-400 bg-indigo-100/50 dark:border-indigo-500 dark:bg-indigo-900/30'
                  } animate-ping`}></div>
                )}
                <Minus className={`w-4 h-4 ${
                  calculatorMode === 'miss' 
                    ? 'text-red-600 dark:text-red-400' 
                    : 'text-indigo-600 dark:text-indigo-400'
                } relative z-10`} />
              </button>
              <div className={`rounded-xl px-8 py-4 shadow-inner ${
                calculatorMode === 'miss'
                  ? 'bg-gradient-to-br from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30'
                  : 'bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30'
              } relative`}>
                <span className={`text-3xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${
                  calculatorMode === 'miss'
                    ? 'from-red-600 to-pink-600'
                    : 'from-green-600 to-emerald-600'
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
                className={`absolute inset-0 w-full h-full bg-transparent text-transparent caret-transparent focus:outline-none focus:ring-2 focus:ring-offset-1 rounded-xl ${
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
                className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm hover:shadow-md ${
                  calculatorMode === 'miss'
                    ? 'border-red-600 dark:border-red-400 hover:bg-gradient-to-br hover:from-red-50 hover:to-pink-50 dark:hover:from-red-900/20 dark:hover:to-pink-900/20'
                    : 'border-green-600 dark:border-green-400 hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 dark:hover:from-green-900/20 dark:hover:to-emerald-900/20'
                }`}
              >
                <Plus className={`w-4 h-4 ${
                  calculatorMode === 'miss' 
                    ? 'text-red-600 dark:text-red-400' 
                    : 'text-green-600 dark:text-green-400'
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Current Attendance */}
          <div className="relative bg-gradient-to-br from-green-50/90 via-emerald-50/90 to-teal-50/90 dark:from-green-900/30 dark:via-emerald-900/30 dark:to-teal-900/30 backdrop-blur-sm border border-green-200/50 dark:border-green-700/50 rounded-lg p-3 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 text-center">
              <p className="text-green-800 dark:text-green-300 font-bold text-xs mb-1">Current</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-0.5">{whatIfData.currentPercentage}%</p>
              <p className="text-xs text-green-600/80 dark:text-green-400/80 font-medium leading-tight">
                {whatIfData.currentAttended}/{whatIfData.currentTotal} classes
              </p>
            </div>
          </div>

          {/* After Missing */}
          <div className={`relative bg-gradient-to-br ${getImpactBg()} backdrop-blur-sm border ${
            calculatorMode === 'miss' 
              ? 'border-orange-200/50 dark:border-orange-700/50' 
              : 'border-blue-200/50 dark:border-blue-700/50'
          } rounded-lg p-3 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 overflow-hidden group`}>
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
              calculatorMode === 'miss' 
                ? 'bg-gradient-to-br from-orange-500/5 to-red-500/5' 
                : 'bg-gradient-to-br from-blue-500/5 to-indigo-500/5'
            }`}></div>
            <div className="relative z-10 text-center">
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
        <div className={`relative bg-gradient-to-br ${getImpactBg()} backdrop-blur-sm rounded-lg shadow-md p-4 border ${
          calculatorMode === 'miss' 
            ? 'border-red-200/50 dark:border-red-700/50' 
            : 'border-blue-200/50 dark:border-blue-700/50'
        } hover:shadow-lg transition-all duration-300 overflow-hidden group`}>
          <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
            calculatorMode === 'miss' 
              ? 'bg-gradient-to-br from-red-500/5 to-pink-500/5' 
              : 'bg-gradient-to-br from-blue-500/5 to-indigo-500/5'
          }`}></div>
          <div className="relative z-10 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-2">
              {calculatorMode === 'miss' ? (
                <TrendingDown className={`w-4 h-4 ${getImpactColor()} group-hover:scale-110 transition-transform duration-300`} />
              ) : (
                <TrendingUp className={`w-4 h-4 ${getImpactColor()} group-hover:scale-110 transition-transform duration-300`} />
              )}
              <p className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                {calculatorMode === 'miss' ? 'Your attendance will drop by' : 'Your attendance will increase by'}
              </p>
            </div>
            <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-3 backdrop-blur-sm shadow-inner">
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
            {calculatorMode === 'miss' && whatIfData.newPercentage < stats.threshold && whatIfData.currentPercentage >= stats.threshold && (
              <div className="mt-3 p-2 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-md">
                <p className="text-red-800 dark:text-red-300 font-semibold text-xs flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3" />
                  Warning: You'll drop below {stats.threshold}% attendance!
                </p>
              </div>
            )}
            
            {calculatorMode === 'miss' && whatIfData.newPercentage < 60 && (
              <div className="mt-3 p-2 bg-red-200 dark:bg-red-900/50 border border-red-400 dark:border-red-600 rounded-md">
                <p className="text-red-900 dark:text-red-200 font-bold text-xs flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3" />
                  Critical: Attendance will be dangerously low!
                </p>
              </div>
            )}

            {/* Success messages for attendance boost */}
            {calculatorMode === 'attend' && whatIfData.newPercentage >= stats.threshold && whatIfData.currentPercentage < stats.threshold && (
              <div className="mt-3 p-2 bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700 rounded-md">
                <p className="text-blue-800 dark:text-blue-300 font-semibold text-xs flex items-center gap-1.5">
                  <TrendingUp className="w-3 h-3" />
                  Great! You'll reach the {stats.threshold}% attendance target!
                </p>
              </div>
            )}

            {calculatorMode === 'attend' && whatIfData.newPercentage >= 85 && (
              <div className="mt-3 p-2 bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-300 dark:border-indigo-700 rounded-md">
                <p className="text-indigo-800 dark:text-indigo-300 font-bold text-xs flex items-center gap-1.5">
                  <TrendingUp className="w-3 h-3" />
                  Excellent! You'll achieve outstanding attendance!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}