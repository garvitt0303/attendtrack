import React, { useState } from 'react';
import { ArrowLeft, Plus, Minus, Trash2 } from 'lucide-react';
import type { Subject } from '../types';
import { SUBJECT_COLORS } from '../types';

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
        <div className="flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-white/20 transition-colors duration-200">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-xl font-bold text-white">Subject Details</h1>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6 border-2 border-indigo-200 dark:border-indigo-700">
          <div className="mb-4">
            <p className="text-gray-700 dark:text-gray-300 mb-2 font-semibold text-sm">Subject Name</p>
            <input
              type="text"
              value={localSubject.name}
              onChange={(e) => setLocalSubject({ ...localSubject, name: e.target.value })}
              className="w-full text-lg font-bold border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 min-h-[44px] touch-manipulation"
              style={{ fontSize: '16px' }}
            />
          </div>

          <div className="mb-4">
            <p className="text-gray-700 dark:text-gray-300 mb-2 font-semibold text-sm">Description</p>
            <textarea
              value={localSubject.description || ''}
              onChange={(e) => setLocalSubject({ ...localSubject, description: e.target.value })}
              rows={2}
              maxLength={200}
              placeholder="e.g. Professor, room, schedule notes"
              className="w-full border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 resize-none touch-manipulation"
              style={{ fontSize: '16px' }}
            />
          </div>

          <div className="mb-4">
            <p className="text-gray-700 dark:text-gray-300 mb-2 font-semibold text-sm">Color</p>
            <div className="flex flex-wrap gap-2.5">
              {SUBJECT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Select color ${c}`}
                  onClick={() => setLocalSubject({ ...localSubject, color: c })}
                  className={`w-9 h-9 rounded-full transition-all duration-200 active:scale-95 ${
                    (localSubject.color || '#6366f1') === c
                      ? 'ring-2 ring-offset-2 ring-gray-900 dark:ring-white dark:ring-offset-gray-800 scale-110'
                      : 'hover:scale-110 opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 font-semibold text-center text-sm">Attendance per Class</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => setAttendancePerClass(Math.max(1, attendancePerClass - 1))}
                  className="w-12 h-12 rounded-lg border-2 border-indigo-300 dark:border-indigo-600 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors duration-200"
                >
                  <Minus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </button>
                <div className="bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-lg px-6 py-3 border-2 border-indigo-200 dark:border-indigo-700">
                  <span className="text-4xl font-bold text-indigo-900 dark:text-indigo-100">{attendancePerClass}</span>
                </div>
                <button 
                  onClick={() => setAttendancePerClass(attendancePerClass + 1)}
                  className="w-12 h-12 rounded-lg border-2 border-indigo-300 dark:border-indigo-600 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors duration-200"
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
                  className="w-10 h-10 rounded-full border-2 border-blue-300 dark:border-blue-600 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                >
                  <Minus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </button>
                <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">{localSubject.classesHeld}</span>
                <button 
                  onClick={() => updateField('classesHeld', 1)}
                  className="w-10 h-10 rounded-full border-2 border-blue-300 dark:border-blue-600 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                >
                  <Plus className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </button>
              </div>
            </div>

            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">Classes Attended</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => updateField('classesAttended', -1)}
                  className="w-10 h-10 rounded-full border-2 border-emerald-300 dark:border-emerald-600 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                >
                  <Minus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </button>
                <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{localSubject.classesAttended}</span>
                <button 
                  onClick={() => updateField('classesAttended', 1)}
                  className="w-10 h-10 rounded-full border-2 border-emerald-300 dark:border-emerald-600 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                >
                  <Plus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </button>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-700 dark:text-gray-300 mb-3 font-semibold text-sm">Attendance Percentage</p>
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-lg p-4 mb-3 border-2 border-purple-200 dark:border-purple-700">
                <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">{percentage}%</p>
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

        <div className="space-y-3">
          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Save Changes
          </button>
          <button
            onClick={onDelete}
            className="w-full bg-white dark:bg-gray-800 border-2 border-red-500 dark:border-red-400 text-red-600 dark:text-red-400 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 hover:shadow-md"
          >
            <Trash2 className="w-5 h-5" />
            Delete Subject
          </button>
        </div>
      </div>
    </div>
  );
}