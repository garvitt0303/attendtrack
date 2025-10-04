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
