import React, { useState } from 'react';
import { Plus, Calendar, CalendarDays, Moon, Sun, Settings as SettingsIcon, BarChart3, Target } from 'lucide-react';
import { useAttendance } from './hooks/useAttendance';
import { useDarkMode } from './hooks/useDarkMode';
import { AttendanceOverview } from './components/AttendanceOverview';
import { AttendanceCard } from './components/AttendanceCard';
import { SubjectDetails } from './components/SubjectDetails';
import { AttendanceHistory } from './components/AttendanceHistory';
import AddSubjectModal from './components/AddSubjectModal';
import { WhatIfCalculator } from './components/WhatIfCalculator';
import { Settings } from './components/Settings';
import { TimetableScreen } from './components/TimetableScreen';
import type { Subject } from './types';

type View = 'dashboard' | 'subject-details' | 'history' | 'add-subject' | 'what-if' | 'timetable' | 'settings';

function App() {
  const { subjects, records, stats, targetPercentage, setTarget, addSubject, updateSubject, deleteSubject, markAttendance, clearAllData } = useAttendance();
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

  const handleAddSubject = (data: { name: string; description: string; color: string; classesHeld: number; classesAttended: number }) => {
    addSubject(data.name, data.classesHeld, data.classesAttended, data.description, data.color);
    setCurrentView('dashboard');
  };

  if (currentView === 'timetable') {
    return (
      <TimetableScreen
        subjects={subjects}
        onClose={() => setCurrentView('dashboard')}
      />
    );
  }

  if (currentView === 'settings') {
    return (
      <Settings
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        targetPercentage={targetPercentage}
        onChangeTarget={setTarget}
        subjects={subjects}
        records={records}
        onClearAllData={clearAllData}
        onClose={() => setCurrentView('dashboard')}
      />
    );
  }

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
        subjects={subjects}
        onClose={() => setCurrentView('dashboard')}
      />
    );
  }

  if (currentView === 'what-if') {
    return (
      <WhatIfCalculator
        subjects={subjects}
        stats={stats}
        targetPercentage={targetPercentage}
        onClose={() => setCurrentView('dashboard')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-all duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                AttendTrack
              </h1>
              <p className="text-sm text-indigo-100 font-medium">Track your class attendance</p>
            </div>
            <button
              onClick={() => setCurrentView('settings')}
              className="p-2 rounded-full border border-white/25 text-white/90 hover:bg-white/15 hover:text-white transition-all duration-200"
              aria-label="Open settings"
            >
              <SettingsIcon className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Stats Bar */}
      <div className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
        showStickyStats ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
          <div className="max-w-md mx-auto px-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-white/20 rounded-lg px-2 py-1">
                  <BarChart3 className="w-3 h-3 text-white" />
                  <span className="text-white font-bold text-sm">{stats.overallPercentage}%</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/15 rounded-lg px-2 py-1">
                  <Target className="w-3 h-3 text-white/80" />
                  <span className="text-white font-bold text-xs">
                    {stats.overallPercentage < targetPercentage ? `${stats.calculations.classesToReachTarget} needed` : `${stats.calculations.canSafelyMiss} safe`}
                  </span>
                </div>
              </div>
              <div className="bg-white/15 rounded-lg px-2 py-1">
                <span className="text-white font-bold text-xs">
                  {stats.calculations.totalAttended}/{stats.calculations.totalClasses}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-md mx-auto p-4 pb-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen">
        {/* Overview Card */}
        <AttendanceOverview stats={stats} onChangeTarget={setTarget} />

        {/* Subject List */}
        <div className="space-y-3">
          {subjects.map(subject => (
            <AttendanceCard
              key={subject.id}
              subject={subject}
              targetPercentage={targetPercentage}
              onMarkPresent={() => markAttendance(subject.id, 'present')}
              onMarkAbsent={() => markAttendance(subject.id, 'absent')}
              onClick={() => handleSubjectClick(subject)}
            />
          ))}
        </div>

        {subjects.length === 0 && (
          <button
            onClick={() => setCurrentView('add-subject')}
            className="w-full bg-white dark:bg-gray-800 rounded-lg p-8 text-center shadow-sm border-2 border-dashed border-indigo-200 dark:border-indigo-700 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md active:scale-[0.98] transition-all duration-200"
          >
              <div className="text-indigo-400 dark:text-indigo-500 mb-4 inline-flex p-3 rounded-full bg-indigo-50 dark:bg-indigo-900/30">
                <Plus className="w-12 h-12" />
              </div>
              <p className="text-gray-900 dark:text-gray-100 mb-2 font-semibold">No subjects added yet</p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Add your first subject to start tracking your attendance</p>
              <span className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-md">
                <Plus className="w-4 h-4" />
                Add Subject
              </span>
          </button>
        )}

        {/* Action Buttons */}
        <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-gray-800/95 border-t border-gray-200 dark:border-gray-700 px-2 pt-2 shadow-2xl backdrop-blur-md safe-area-bottom">
          <div className="max-w-md mx-auto grid grid-cols-4 gap-1">
            <button
              onClick={() => setCurrentView('add-subject')}
              className="min-w-0 flex items-center justify-center gap-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white min-h-[40px] px-1 rounded-lg font-semibold transition-all duration-200 text-[11px] whitespace-nowrap shadow-md active:scale-95"
            >
              <Plus className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">Add Subject</span>
            </button>
            <button
              onClick={() => setCurrentView('timetable')}
              className="min-w-0 flex items-center justify-center gap-1 border-2 border-emerald-300 dark:border-emerald-500 text-emerald-700 dark:text-emerald-300 min-h-[40px] px-1 rounded-lg font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all duration-200 text-[11px] whitespace-nowrap active:scale-95"
            >
              <CalendarDays className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">Timetable</span>
            </button>
            <button
              onClick={() => setCurrentView('what-if')}
              className="min-w-0 flex items-center justify-center gap-1 border-2 border-indigo-300 dark:border-indigo-500 text-indigo-700 dark:text-indigo-300 min-h-[40px] px-1 rounded-lg font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200 text-[11px] whitespace-nowrap active:scale-95"
            >
              <span className="truncate">What If?</span>
            </button>
            <button
              onClick={() => setCurrentView('history')}
              className="min-w-0 flex items-center justify-center gap-1 border-2 border-purple-300 dark:border-purple-500 text-purple-700 dark:text-purple-300 min-h-[40px] px-1 rounded-lg font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200 text-[11px] whitespace-nowrap active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">History</span>
            </button>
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
    </div>
  );
}

export default App;