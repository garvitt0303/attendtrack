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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Subject Details</h1>
        </div>
      </div>

      <div className="p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6 border border-gray-200 dark:border-gray-700">
          <div className="mb-4">
            <p className="text-gray-700 dark:text-gray-300 mb-2 font-semibold text-sm">Subject Name</p>
            <input
              type="text"
              value={localSubject.name}
              onChange={(e) => setLocalSubject({ ...localSubject, name: e.target.value })}
              className="w-full text-lg font-bold border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
            />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 font-semibold text-center text-sm">Attendance per Class</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => setAttendancePerClass(Math.max(1, attendancePerClass - 1))}
                  className="w-12 h-12 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <Minus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg px-6 py-3">
                  <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">{attendancePerClass}</span>
                </div>
                <button 
                  onClick={() => setAttendancePerClass(attendancePerClass + 1)}
                  className="w-12 h-12 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <Plus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>

            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">Total Classes Held</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => updateField('classesHeld', -1)}
                  className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <Minus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
                <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">{localSubject.classesHeld}</span>
                <button 
                  onClick={() => updateField('classesHeld', 1)}
                  className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <Plus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>

            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm">Classes Attended</p>
              <div className="flex items-center justify-center gap-6">
                <button 
                  onClick={() => updateField('classesAttended', -1)}
                  className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <Minus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
                <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">{localSubject.classesAttended}</span>
                <button 
                  onClick={() => updateField('classesAttended', 1)}
                  className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  <Plus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-700 dark:text-gray-300 mb-3 font-semibold text-sm">Attendance Percentage</p>
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-3">
                <p className="text-4xl font-bold text-gray-900 dark:text-gray-100">{percentage}%</p>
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
            className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white py-4 rounded-lg font-semibold transition-colors duration-200"
          >
            Save Changes
          </button>
          <button
            onClick={onDelete}
            className="w-full bg-white dark:bg-gray-800 border border-red-500 dark:border-red-400 text-red-600 dark:text-red-400 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
          >
            <Trash2 className="w-5 h-5" />
            Delete Subject
          </button>
        </div>
      </div>
    </div>
  );
}