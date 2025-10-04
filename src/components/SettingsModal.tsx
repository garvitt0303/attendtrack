import React, { useState } from 'react';
import { X, Settings, Target, Moon, Sun } from 'lucide-react';

interface SettingsModalProps {
  currentThreshold: number;
  isDarkMode: boolean;
  onSave: (threshold: number) => void;
  onToggleDarkMode: () => void;
  onClose: () => void;
}

export function SettingsModal({ currentThreshold, isDarkMode, onSave, onToggleDarkMode, onClose }: SettingsModalProps) {
  const [threshold, setThreshold] = useState(currentThreshold);

  const handleSave = () => {
    if (threshold >= 1 && threshold <= 100) {
      onSave(threshold);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
              <Settings className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              <Moon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Theme
            </label>
            <button
              onClick={onToggleDarkMode}
              className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="text-gray-900 dark:text-white font-semibold">
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-white" />
                ) : (
                  <Sun className="w-5 h-5 text-white" />
                )}
              </div>
            </button>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Attendance Target Criteria
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max="100"
                value={threshold}
                onChange={(e) => setThreshold(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white font-semibold text-lg"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">
                %
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
              Set your minimum attendance percentage. The app will calculate based on this target.
            </p>
            <div className="mt-4 p-3 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Attendance Levels:</p>
              <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                <li>Excellent: {Math.min(threshold + 10, 100)}% and above</li>
                <li>Good: {threshold}% - {Math.min(threshold + 9, 100)}%</li>
                <li>Needs Improvement: {Math.max(threshold - 15, 0)}% - {threshold - 1}%</li>
                <li>Poor: Below {Math.max(threshold - 15, 0)}%</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
          <button onClick={onClose} className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl font-semibold">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={threshold < 1 || threshold > 100}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold disabled:opacity-50"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
