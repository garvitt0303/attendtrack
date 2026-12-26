import React, { useState } from 'react';
import {
  ArrowLeft,
  Moon,
  Sun,
  Target,
  Download,
  Trash2,
  AlertTriangle,
  Check,
  GraduationCap,
  X,
} from 'lucide-react';
import { exportAttendanceCsv } from '../utils/exportAttendance';
import { TimetableSettings } from './TimetableSettings';
import type { AttendanceRecord, Subject } from '../types';

interface SettingsProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  targetPercentage: number;
  onChangeTarget: (value: number) => void;
  subjects: Subject[];
  records: AttendanceRecord[];
  onClearAllData: () => void;
  onClose: () => void;
}

export function Settings({
  isDarkMode,
  onToggleDarkMode,
  targetPercentage,
  onChangeTarget,
  subjects,
  records,
  onClearAllData,
  onClose,
}: SettingsProps) {
  const [draftTarget, setDraftTarget] = useState(String(targetPercentage));
  const [targetSaved, setTargetSaved] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const saveTarget = () => {
    const value = parseInt(draftTarget, 10);
    if (!isNaN(value)) {
      onChangeTarget(value);
      setTargetSaved(true);
      setTimeout(() => setTargetSaved(false), 2000);
    }
  };

  const handleExport = () => {
    if (records.length === 0) return;
    exportAttendanceCsv(subjects, records);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
        <div className="flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-white/20 transition-colors duration-200">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-xl font-bold text-white">Settings</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Appearance */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Appearance</p>
          </div>
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              {isDarkMode ? (
                <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                  <Moon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
              ) : (
                <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                  <Sun className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
              )}
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Dark Mode</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {isDarkMode ? 'Currently on' : 'Currently off'}
                </p>
              </div>
            </div>
            <button
              onClick={onToggleDarkMode}
              className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
                isDarkMode ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
              aria-label="Toggle dark mode"
            >
              <span
                className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-200 ${
                  isDarkMode ? 'translate-x-5' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Attendance Target */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Attendance</p>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                <Target className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Attendance Target</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Minimum percentage your college requires
                </p>
              </div>
            </div>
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
                }}
                className="flex-1 px-4 py-2.5 border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                style={{ fontSize: '16px' }}
              />
              <span className="text-gray-500 dark:text-gray-400 font-bold">%</span>
              <button
                onClick={saveTarget}
                className={`p-2.5 rounded-lg font-semibold transition-all duration-200 ${
                  targetSaved
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white'
                }`}
                aria-label="Save target"
              >
                {targetSaved ? <Check className="w-5 h-5" /> : <Check className="w-5 h-5" />}
              </button>
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              You can also change this anytime from the Target chip on the home screen.
            </p>
          </div>
        </div>

        {/* College Timetable */}
        <TimetableSettings subjects={subjects} />

        {/* Data */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Data</p>
          </div>
          <div className="p-4 space-y-3">
            <button
              onClick={handleExport}
              disabled={records.length === 0}
              className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-indigo-200 dark:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                <Download className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Export Attendance</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {records.length > 0
                    ? `Download a CSV with ${records.length} record${records.length !== 1 ? 's' : ''}`
                    : 'No records to export yet'}
                </p>
              </div>
            </button>

            <button
              onClick={() => setShowClearConfirm(true)}
              disabled={subjects.length === 0 && records.length === 0}
              className="w-full flex items-center gap-3 p-3 rounded-lg border-2 border-red-200 dark:border-red-800 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-red-600 dark:text-red-400 text-sm">Clear All Data</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {subjects.length > 0 || records.length > 0
                    ? `Remove all ${subjects.length} subject${subjects.length !== 1 ? 's' : ''} and ${records.length} record${records.length !== 1 ? 's' : ''}`
                    : 'Nothing to clear'}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">About</p>
          </div>
          <div className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-gray-100 text-sm">AttendTrack</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Version 1.0 - Attendance tracking</p>
            </div>
          </div>
        </div>
      </div>

      {/* Clear-data confirmation */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-sm shadow-2xl border-2 border-red-200 dark:border-red-800">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Clear all data?</h2>
              </div>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
              This permanently removes all {subjects.length} subject{subjects.length !== 1 ? 's' : ''} and{' '}
              {records.length} attendance record{records.length !== 1 ? 's' : ''} from this device.
            </p>
            <p className="text-sm text-red-600 dark:text-red-400 font-medium mb-5">
              This cannot be undone. Export first if you want a copy.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onClearAllData();
                  setShowClearConfirm(false);
                  onClose();
                }}
                className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                Delete Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
