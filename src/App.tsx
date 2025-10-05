import React, { useState } from 'react';
import { Plus, Calendar, ArrowLeft, Moon, Sun, Sparkles, BarChart3, Target } from 'lucide-react';
import { useAttendance } from './hooks/useAttendance';
import { useDarkMode } from './hooks/useDarkMode';
import { AttendanceOverview } from './components/AttendanceOverview';
import { AttendanceCard } from './components/AttendanceCard';
import { SubjectDetails } from './components/SubjectDetails';
import { AttendanceHistory } from './components/AttendanceHistory';
import { AddSubjectModal } from './components/AddSubjectModal';
import { WhatIfCalculator } from './components/WhatIfCalculator';
import type { Subject } from './types';

type View = 'dashboard' | 'subject-details' | 'history' | 'add-subject' | 'what-if';

function App() {
  const { subjects, records, stats, addSubject, updateSubject, deleteSubject, markAttendance } = useAttendance();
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-all duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
                AttendTrack
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Professional attendance tracking</p>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Stats Bar */}
      <div className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
        showStickyStats ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        <div className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-md mx-auto px-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-lg px-2 py-1">
                  <BarChart3 className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                  <span className="text-blue-900 dark:text-blue-100 font-bold text-sm">{stats.overallPercentage}%</span>
                </div>
                <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1">
                  <Target className="w-3 h-3 text-gray-600 dark:text-gray-400" />
                  <span className="text-gray-900 dark:text-gray-100 font-bold text-xs">
                    {stats.overallPercentage < 75 ? `${stats.calculations.classesToReach75} needed` : `${stats.calculations.canSafelyMiss} safe`}
                  </span>
                </div>
              </div>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1">
                <span className="text-gray-900 dark:text-gray-100 font-bold text-xs">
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
              onMarkPresent={() => markAttendance(subject.id, 'present')}
              onMarkAbsent={() => markAttendance(subject.id, 'absent')}
              onClick={() => handleSubjectClick(subject)}
            />
          ))}
        </div>

        {subjects.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="text-gray-400 dark:text-gray-500 mb-4">
                <Plus className="w-12 h-12 mx-auto" />
              </div>
              <p className="text-gray-900 dark:text-gray-100 mb-2 font-semibold">No subjects added yet</p>
              <p className="text-gray-600 dark:text-gray-400">Add your first subject to start tracking attendance</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 shadow-lg">
          <div className="max-w-md mx-auto flex gap-3">
            <button
              onClick={() => setCurrentView('add-subject')}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Subject
            </button>
            <div className="flex gap-2 flex-1">
              <button
                onClick={() => setCurrentView('what-if')}
                className="flex-1 flex items-center justify-center gap-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 text-xs"
              >
                What If?
              </button>
              <button
              onClick={() => setCurrentView('history')}
                className="flex-1 flex items-center justify-center gap-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 text-xs"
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
    </div>
  );
}

export default App;