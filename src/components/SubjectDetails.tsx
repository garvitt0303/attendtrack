import React, { useState } from 'react';
import { ArrowLeft, Plus, Minus, Trash2 } from 'lucide-react';
import type { Subject } from '../types';

interface SubjectDetailsProps {
  subject: Subject;
  onClose: () => void;
  onUpdate: (updates: Partial<Subject>) => void;
  onDelete: () => void;
}

export function SubjectDetails({ subject, onClose, onUpdate, onDelete }: SubjectDetailsProps) {
  const [attendancePerClass, setAttendancePerClass] = useState(subject.attendancePerClass || 1);
  const [localSubject, setLocalSubject] = useState(subject);
  
  // Calculate percentage considering attendance per class
  const totalClassPoints = localSubject.classesHeld * attendancePerClass;
  const totalAttendedPoints = localSubject.classesAttended * attendancePerClass;
  const percentage = totalClassPoints > 0 ? Math.round((totalAttendedPoints / totalClassPoints) * 10000) / 100 : 0;

  const updateField = (field: 'classesHeld' | 'classesAttended', delta: number) => {
    let newValue;
    
    // Both fields increment/decrement by 1
    newValue = Math.max(0, localSubject[field] + delta);
    
    let updatedSubject;
    if (field === 'classesHeld') {
      updatedSubject = { 
        ...localSubject,
        classesHeld: newValue,
        classesAttended: Math.min(localSubject.classesAttended, newValue)
      };
    } else {
      updatedSubject = { 
        ...localSubject,
        classesAttended: newValue
      };
    }
    setLocalSubject(updatedSubject);
  };

  const handleSave = () => {
    onUpdate({ 
      ...localSubject,
      attendancePerClass 
    });
    onClose();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-500">
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-xl border-b border-white/20 dark:border-gray-700/50">
        <div className="flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
            <ArrowLeft className="w-5 h-5 text-indigo-600 dark:text-indigo-400 drop-shadow-sm" />
          </button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Subject Details</h1>
        </div>
      </div>

      <div className="p-4">
        <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-6 border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
          <div className="mb-4">
            <p className="text-gray-700 dark:text-gray-300 mb-2 font-semibold text-sm">Subject Name</p>
            <input
              type="text"
              value={localSubject.name}
              onChange={(e) => setLocalSubject({ ...localSubject, name: e.target.value })}
              className="w-full text-lg font-bold border-2 border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm text-gray-900 dark:text-gray-100 rounded-xl p-3 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-500 hover:border-indigo-300 transition-all duration-300 shadow-sm"
            />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 font-semibold text-center text-sm">Attendance per Class</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => setAttendancePerClass(Math.max(1, attendancePerClass - 1))}
                  className="w-12 h-12 rounded-xl border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 hover:scale-110 active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <Minus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </button>
                <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl px-6 py-3 shadow-inner">
                  <span className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{attendancePerClass}</span>
                </div>
                <button 
                  onClick={() => setAttendancePerClass(attendancePerClass + 1)}
                  className="w-12 h-12 rounded-xl border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 hover:scale-110 active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  <Plus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </button>
              </div>
            </div>

            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">Total Classes Held</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => updateField('classesHeld', -1)}
                  className="w-10 h-10 rounded-full border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
                >
                  <Minus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </button>
                <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{localSubject.classesHeld}</span>
                <button 
                  onClick={() => updateField('classesHeld', 1)}
                  className="w-10 h-10 rounded-full border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
                >
                  <Plus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </button>
              </div>
            </div>

            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">Classes Attended</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => updateField('classesAttended', -1)}
                  className="w-10 h-10 rounded-full border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
                >
                  <Minus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </button>
                <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">{localSubject.classesAttended}</span>
                <button 
                  onClick={() => updateField('classesAttended', 1)}
                  className="w-10 h-10 rounded-full border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
                >
                  <Plus className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </button>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-700 dark:text-gray-300 mb-3 font-semibold text-sm">Attendance Percentage</p>
              <div className="bg-gradient-to-br from-orange-100 to-pink-100 dark:from-orange-900/30 dark:to-pink-900/30 rounded-xl p-4 shadow-inner mb-3">
                <p className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">{percentage}%</p>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                {localSubject.classesAttended} out of {localSubject.classesHeld} classes attended
              </p>
              {attendancePerClass > 1 && (
                <p className="text-xs text-gray-500 dark:text-gray-500 font-medium mt-1">
                  ({totalAttendedPoints} attendance points out of {totalClassPoints} total)
                </p>
              )}
            </div>
          </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleSave}
            className="relative w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700 text-white py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/25 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span className="relative z-10">Save Changes</span>
          </button>
          <button
            onClick={onDelete}
            className="w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-2 border-red-500 dark:border-red-400 text-red-600 dark:text-red-400 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 dark:hover:from-red-900/20 dark:hover:to-pink-900/20 hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
          >
            <Trash2 className="w-5 h-5" />
            Delete Subject
          </button>
        </div>
      </div>
    </div>
  );
}