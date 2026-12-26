import React from 'react';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { TimetableSettings } from './TimetableSettings';
import type { Subject } from '../types';

interface TimetableScreenProps {
  subjects: Subject[];
  onClose: () => void;
}

export function TimetableScreen({ subjects, onClose }: TimetableScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
        <div className="max-w-md mx-auto flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-white/20 transition-colors duration-200" aria-label="Back to dashboard">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <CalendarDays className="w-5 h-5 text-white mr-2" />
          <div>
            <h1 className="text-xl font-bold text-white">Timetable</h1>
            <p className="text-xs text-indigo-100 font-medium">Plan your weekly classes</p>
          </div>
        </div>
      </div>
      <div className="max-w-md mx-auto p-4">
        <TimetableSettings subjects={subjects} />
      </div>
    </div>
  );
}
