import React, { useState } from 'react';
import { Plus, Calendar, ArrowLeft, Moon, Sun, Sparkles } from 'lucide-react';
import { useAttendance } from './hooks/useAttendance';
import { useDarkMode } from './hooks/useDarkMode';
import { AttendanceOverview } from './components/AttendanceOverview';
import { AttendanceCard } from './components/AttendanceCard';
import { SubjectDetails } from './components/SubjectDetails';
import { AttendanceHistory } from './components/AttendanceHistory';
import { AddSubjectModal } from './components/AddSubjectModal';
import type { Subject } from './types';

type View = 'dashboard' | 'subject-details' | 'history' | 'add-subject';

function App() {
  const { subjects, records, stats, addSubject, updateSubject, deleteSubject, markAttendance } = useAttendance();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-500">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-800 dark:via-purple-800 dark:to-pink-800 shadow-2xl overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-300 rounded-full blur-2xl animate-bounce"></div>
          <div className="absolute bottom-0 left-1/2 w-40 h-40 bg-pink-300 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Sparkles className="w-8 h-8 text-yellow-300 animate-spin" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-0 w-8 h-8 bg-yellow-300 rounded-full blur-md opacity-30 animate-ping"></div>
              </div>
              <h1 className="text-3xl font-bold text-white tracking-wide bg-gradient-to-r from-white to-yellow-100 bg-clip-text text-transparent">
                AttendTrack
              </h1>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 transition-all duration-300 hover:scale-110 active:scale-95"
            >
              {isDarkMode ? (
                <Sun className="w-6 h-6 text-yellow-300 drop-shadow-lg" />
              ) : (
                <Moon className="w-6 h-6 text-blue-200 drop-shadow-lg" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto p-6 pb-32">
        {/* Overview Card */}
        <AttendanceOverview stats={stats} />

        {/* Subject List */}
        <div className="space-y-4">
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
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-xl border border-white/20 dark:border-gray-700/50 hover:shadow-2xl transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-2xl"></div>
            <div className="relative">
              <div className="text-indigo-400 dark:text-indigo-500 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                <Plus className="w-16 h-16 mx-auto animate-pulse" />
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium">No subjects added yet</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Add your first subject to start tracking attendance</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-white/20 dark:border-gray-700/50 p-6 shadow-2xl">
          <div className="max-w-md mx-auto flex gap-4">
            <button
              onClick={() => setCurrentView('add-subject')}
              className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700 text-white py-4 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105 active:scale-95 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <Plus className="w-6 h-6 relative z-10" />
              Add Subject
            </button>
            <button
              onClick={() => setCurrentView('history')}
              className="flex-1 flex items-center justify-center gap-3 border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 py-4 rounded-2xl font-semibold hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-sm"
            >
              <Calendar className="w-6 h-6" />
              History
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