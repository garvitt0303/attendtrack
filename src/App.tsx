import React, { useState } from 'react';
import { Plus, Calendar, ArrowLeft, Moon, Sun, Sparkles, BarChart3, Target } from 'lucide-react';
import { useAttendance } from './hooks/useAttendance';
import { useDarkMode } from './hooks/useDarkMode';
import { AttendanceOverview } from './components/AttendanceOverview';
import { AttendanceCard } from './components/AttendanceCard';
import { SubjectDetails } from './components/SubjectDetails';
import { AttendanceHistory } from './components/AttendanceHistory';
import AddSubjectModal from './components/AddSubjectModal';
import { WhatIfCalculator } from './components/WhatIfCalculator';
import type { Subject } from './types';

type View = 'dashboard' | 'subject-details' | 'history' | 'what-if';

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
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">
                AttendTrack
              </h1>
              <p className="text-sm text-indigo-100 font-medium">Professional attendance tracking</p>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors duration-200"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-300" />
              ) : (
                <Moon className="w-5 h-5 text-white" />
              )}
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
                    {stats.overallPercentage < 75 ? `${stats.calculations.classesToReach75} needed` : `${stats.calculations.canSafelyMiss} safe`}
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
              <div className="text-indigo-300 dark:text-indigo-400 mb-4">
                <Plus className="w-12 h-12 mx-auto" />
              </div>
              <p className="text-gray-900 dark:text-gray-100 mb-2 font-semibold">No subjects added yet</p>
              <p className="text-gray-600 dark:text-gray-400">Add your first subject to start tracking attendance</p>
          </div>
        )}

        {/* Action Buttons */}
        {/* Black Pill Navigation Bar */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-gray-900 dark:bg-black rounded-full shadow-2xl px-6 py-3 border border-gray-800 dark:border-gray-700">
            <div className="flex items-center justify-center gap-8">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`p-3 rounded-full transition-all duration-300 ${
                  currentView === 'dashboard'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg transform scale-110'
                    : 'hover:bg-gray-800 dark:hover:bg-gray-700 hover:scale-105'
                }`}
              >
                <BarChart3 className={`w-6 h-6 transition-all duration-300 ${
                  currentView === 'dashboard' 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-white'
                }`} />
              </button>
              
              <button
                onClick={() => setCurrentView('add-subject')}
                className={`p-3 rounded-full transition-all duration-300 ${
                  currentView === 'add-subject'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg transform scale-110'
                    : 'hover:bg-gray-800 dark:hover:bg-gray-700 hover:scale-105'
                }`}
              >
                <Plus className={`w-6 h-6 transition-all duration-300 ${
                  currentView === 'add-subject' 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-white'
                }`} />
              </button>
              
              <button
                onClick={() => setCurrentView('what-if')}
                className={`p-3 rounded-full transition-all duration-300 ${
                  currentView === 'what-if'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg transform scale-110'
                    : 'hover:bg-gray-800 dark:hover:bg-gray-700 hover:scale-105'
                }`}
              >
                <Sparkles className={`w-6 h-6 transition-all duration-300 ${
                  currentView === 'what-if' 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-white'
                }`} />
              </button>
              
              <button
                onClick={() => setCurrentView('history')}
                className={`p-3 rounded-full transition-all duration-300 ${
                  currentView === 'history'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg transform scale-110'
                    : 'hover:bg-gray-800 dark:hover:bg-gray-700 hover:scale-105'
                }`}
              >
                <Calendar className={`w-6 h-6 transition-all duration-300 ${
                  currentView === 'history' 
                    ? 'text-white' 
                    : 'text-gray-400 hover:text-white'
                }`} />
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