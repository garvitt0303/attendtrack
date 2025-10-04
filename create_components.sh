#!/bin/bash

# Create stub components to get the build working
# These will be basic versions that compile

# SubjectDetails
cat > src/components/SubjectDetails.tsx << 'EOF'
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
  const [localSubject, setLocalSubject] = useState(subject);
  const [attendancePerClass, setAttendancePerClass] = useState(subject.attendancePerClass || 1);

  const totalClassPoints = localSubject.classesHeld * attendancePerClass;
  const totalAttendedPoints = localSubject.classesAttended * attendancePerClass;
  const percentage = totalClassPoints > 0 ? Math.round((totalAttendedPoints / totalClassPoints) * 10000) / 100 : 0;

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
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-6">
          <input
            type="text"
            value={localSubject.name}
            onChange={(e) => setLocalSubject({ ...localSubject, name: e.target.value })}
            className="w-full text-lg font-bold border-2 border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-700/80 rounded-xl p-3 mb-4"
          />
          <div className="flex items-center justify-center gap-6 mb-4">
            <button onClick={() => setAttendancePerClass(Math.max(1, attendancePerClass - 1))} className="w-10 h-10 rounded-full border-2 border-indigo-600">
              <Minus className="w-4 h-4 text-indigo-600 mx-auto" />
            </button>
            <input
              type="number"
              min="1"
              value={attendancePerClass}
              onChange={(e) => setAttendancePerClass(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-20 text-center text-3xl font-bold text-indigo-600 bg-transparent"
            />
            <button onClick={() => setAttendancePerClass(attendancePerClass + 1)} className="w-10 h-10 rounded-full border-2 border-indigo-600">
              <Plus className="w-4 h-4 text-indigo-600 mx-auto" />
            </button>
          </div>
          <button onClick={handleSave} className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold mb-2">
            Save Changes
          </button>
          <button onClick={onDelete} className="w-full border-2 border-red-500 text-red-500 py-3 rounded-xl font-semibold">
            Delete Subject
          </button>
        </div>
      </div>
    </div>
  );
}
EOF

# AttendanceHistory
cat > src/components/AttendanceHistory.tsx << 'EOF'
import React from 'react';
import { ArrowLeft, Calendar } from 'lucide-react';
import type { AttendanceRecord } from '../types';

interface AttendanceHistoryProps {
  records: AttendanceRecord[];
  onClose: () => void;
}

export function AttendanceHistory({ records, onClose }: AttendanceHistoryProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950">
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-xl border-b">
        <div className="flex items-center p-3">
          <button onClick={onClose} className="mr-3 p-2 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-indigo-600" />
          </button>
          <h1 className="text-xl font-bold">Attendance History</h1>
        </div>
      </div>
      <div className="p-4">
        {records.length === 0 ? (
          <div className="text-center p-8">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p>No attendance records yet</p>
          </div>
        ) : (
          <div className="space-y-2">
            {records.map(record => (
              <div key={record.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <div className="flex justify-between">
                  <span className="font-semibold">{record.subjectName}</span>
                  <span className={record.status === 'present' ? 'text-green-600' : 'text-red-600'}>
                    {record.status}
                  </span>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(record.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
EOF

echo "Components created successfully"
