import React, { useState } from 'react';
import { Plus, Calendar, ArrowLeft, Moon, Sun, Sparkles, BarChart3, Target, Settings } from 'lucide-react';
import { useAttendance } from './hooks/useAttendance';
import { useDarkMode } from './hooks/useDarkMode';
import { AttendanceOverview } from './components/AttendanceOverview';
import { AttendanceCard } from './components/AttendanceCard';
import { SubjectDetails } from './components/SubjectDetails';
import { AttendanceHistory } from './components/AttendanceHistory';
import { AddSubjectModal } from './components/AddSubjectModal';
import { WhatIfCalculator } from './components/WhatIfCalculator';
import { SettingsModal } from './components/SettingsModal';
import type { Subject } from './types';

type View = 'dashboard' | 'subject-details' | 'history' | 'add-subject' | 'what-if' | 'settings';

function App() {
  const { subjects, records, stats, threshold, setThreshold, addSubject, updateSubject, deleteSubject, markAttendance } = useAttendance();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [showStickyStats, setShowStickyStats] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowStickyStats(scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubjectClick = (subject: Subject) => {
    setSelectedSubject(subject);
    setCurrentView('subject-details');
  };

  const handleUpdateSubject = (updates: Partial<Subject>) => {
    if (selectedSubject) {
      updateSubject(selectedSubject.id, updates);
      setSelectedSubject({ ...selectedSubject, ...updates });
    }
  };

  const handleDeleteSubject = () => {
    if (selectedSubject) {
      deleteSubject(selectedSubject.id);
      setCurrentView('dashboard');
      setSelectedSubject(null);
    }
  };

  const handleAddSubject = (name: string, classesHeld: number, classesAttended: number) => {
    addSubject(name, classesHeld, classesAttended);
    setCurrentView('dashboard');
  };

  if (currentView === 'subject-details' && selectedSubject) {
    return (
      <SubjectDetails
        subject={selectedSubject}
        onClose={() => setCurrentView('dashboard')}
        onUpdate={handleUpdateSubject}
        onDelete={handleDeleteSubject}
      />
    );
  }

  if (currentView === 'history') {
    return (
      <AttendanceHistory
        records={records}
        onClose={() => setCurrentView('dashboard')}
      />
    );
  }

  if (currentView === 'what-if') {
    return (
      <WhatIfCalculator
        subjects={subjects}
        stats={stats}
        onClose={() => setCurrentView('dashboard')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-500">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-800 dark:via-indigo-800 dark:to-purple-800 shadow-xl overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-300 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-300 rounded-full blur-2xl animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-indigo-300 rounded-full blur-xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-wide bg-gradient-to-r from-white via-cyan-100 to-blue-100 bg-clip-text text-transparent drop-shadow-lg">
                AttendTrack
              </h1>
              <p className="text-xs text-blue-100 font-medium opacity-90">Track your attendance smartly</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentView('settings')}
                className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 hover:border-white/40 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
              >
                <Settings className="w-5 h-5 text-blue-100 drop-shadow-lg" />
              </button>
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 hover:border-white/40 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-200 drop-shadow-lg" />
                ) : (
                  <Moon className="w-5 h-5 text-blue-100 drop-shadow-lg" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Stats Bar */}
      <div className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
        showStickyStats ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 dark:from-indigo-700 dark:via-purple-700 dark:to-blue-700 shadow-xl backdrop-blur-xl border-b border-white/20 dark:border-gray-700/50">
          <div className="max-w-md mx-auto px-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-white/20 dark:bg-black/20 rounded-lg px-2 py-1 backdrop-blur-sm">
                  <BarChart3 className="w-3 h-3 text-white animate-pulse" />
                  <span className="text-white font-bold text-sm">{stats.overallPercentage}%</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/20 dark:bg-black/20 rounded-lg px-2 py-1 backdrop-blur-sm">
                  <Target className="w-3 h-3 text-white animate-pulse delay-300" />
                  <span className="text-white font-bold text-xs">
                    {stats.overallPercentage < stats.threshold ? `${stats.calculations.classesToReachTarget} needed` : `${stats.calculations.canSafelyMiss} safe`}
                  </span>
                </div>
              </div>
              <div className="bg-white/20 dark:bg-black/20 rounded-lg px-2 py-1 backdrop-blur-sm">
                <span className="text-white font-bold text-xs">
                  {stats.calculations.totalAttended}/{stats.calculations.totalClasses}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-md mx-auto p-4 pb-24">
        {/* Overview Card */}
        <AttendanceOverview stats={stats} />

        {/* Subject List */}
        <div className="space-y-3">
          {subjects.map(subject => (
            <AttendanceCard
              key={subject.id}
              subject={subject}
              threshold={threshold}
              onMarkPresent={() => markAttendance(subject.id, 'present')}
              onMarkAbsent={() => markAttendance(subject.id, 'absent')}
              onClick={() => handleSubjectClick(subject)}
            />
          ))}
        </div>

        {subjects.length === 0 && (
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-2xl"></div>
            <div className="relative">
              <div className="text-indigo-400 dark:text-indigo-500 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                <Plus className="w-12 h-12 mx-auto animate-pulse" />
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-1 font-medium text-sm">No subjects added yet</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Add your first subject to start tracking attendance</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-white/20 dark:border-gray-700/50 p-4 shadow-xl">
          <div className="max-w-md mx-auto flex gap-3">
            <button
              onClick={() => setCurrentView('add-subject')}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700 text-white py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/25 hover:scale-105 active:scale-95 transition-all duration-300 relative overflow-hidden group text-xs"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <Plus className="w-4 h-4 relative z-10" />
              Add Subject
            </button>
            <div className="flex gap-2 flex-1">
              <button
                onClick={() => setCurrentView('what-if')}
                className="flex-1 flex items-center justify-center gap-1 border-2 border-orange-500 dark:border-orange-400 text-orange-600 dark:text-orange-400 py-3 rounded-xl font-semibold hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 dark:hover:from-orange-900/20 dark:hover:to-red-900/20 hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-sm text-xs"
              >
                What If?
              </button>
              <button
              onClick={() => setCurrentView('history')}
                className="flex-1 flex items-center justify-center gap-1 border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 py-3 rounded-xl font-semibold hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-sm text-xs"
            >
              <Calendar className="w-4 h-4" />
              History
            </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Subject Modal */}
      {currentView === 'add-subject' && (
        <AddSubjectModal
          onAdd={handleAddSubject}
          onClose={() => setCurrentView('dashboard')}
        />
      )}

      {/* Settings Modal */}
      {currentView === 'settings' && (
        <SettingsModal
          currentThreshold={threshold}
          onSave={setThreshold}
          onClose={() => setCurrentView('dashboard')}
        />
      )}
    </div>
  );
}

export default App;