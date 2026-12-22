import React from 'react';
import { ArrowLeft, Calendar, X, Download } from 'lucide-react';
import type { AttendanceRecord, Subject } from '../types';
import { exportAttendanceCsv } from '../utils/exportAttendance';

interface AttendanceHistoryProps {
  records: AttendanceRecord[];
  subjects: Subject[];
  onClose: () => void;
}

export function AttendanceHistory({ records, subjects, onClose }: AttendanceHistoryProps) {
  const [selectedDate, setSelectedDate] = React.useState<string>('');
  const [showDatePicker, setShowDatePicker] = React.useState(false);
  const [showExportToast, setShowExportToast] = React.useState(false);

  const handleExport = () => {
    if (records.length === 0) return;
    exportAttendanceCsv(subjects, records);
    setShowExportToast(true);
    setTimeout(() => setShowExportToast(false), 3000);
  };

  // Filter records by selected date if a date is selected
  const filteredRecords = selectedDate 
    ? records.filter(record => {
        const recordDate = new Date(record.date);
        const selected = new Date(selectedDate);
        return recordDate.toDateString() === selected.toDateString();
      })
    : records;

  const groupedRecords = records.reduce((acc, record) => {
    const dateKey = record.date.toDateString();
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(record);
    return acc;
  }, {} as Record<string, AttendanceRecord[]>);

  const filteredGroupedRecords = filteredRecords.reduce((acc, record) => {
    const dateKey = record.date.toDateString();
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(record);
    return acc;
  }, {} as Record<string, AttendanceRecord[]>);

  const sortedDates = Object.keys(groupedRecords).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  const filteredSortedDates = Object.keys(filteredGroupedRecords).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setShowDatePicker(false);
  };

  const handleQuickSelect = (dateKey: string) => {
    const selectedDate = formatDateForInput(new Date(dateKey));
    setSelectedDate(selectedDate);
    setShowDatePicker(false);
  };

  const clearDateFilter = () => {
    setSelectedDate('');
  };

  const formatDateForInput = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const today = formatDateForInput(new Date());

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 shadow-lg">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center">
            <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-white/20 transition-colors duration-200">
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <h1 className="text-xl font-bold text-white">History</h1>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleExport}
              disabled={records.length === 0}
              title="Export attendance history"
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 active:scale-95 transition-all duration-200"
            >
              <Download className="w-4 h-4 text-white" />
            </button>
            {selectedDate && (
              <button
                onClick={clearDateFilter}
                className="p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 hover:scale-110 active:scale-95 transition-all duration-300"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            )}
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg text-xs font-semibold transition-colors duration-200 backdrop-blur-sm"
            >
              {selectedDate ? new Date(selectedDate).toLocaleDateString() : new Date().toLocaleDateString()}
            </button>
          </div>
          </div>
        </div>
        
        {/* Date Picker Dropdown */}
        {showDatePicker && (
          <div className="fixed inset-x-4 top-16 md:absolute md:right-3 md:top-14 md:inset-x-auto md:w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-4 z-50">
            <div className="mb-2">
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Select Date
              </label>
              <input
                type="date"
                max={today}
                value={selectedDate}
                onChange={(e) => handleDateSelect(e.target.value)}
               placeholder="dd/mm/yyyy"
                className="w-full border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 text-base md:text-sm min-h-[44px] touch-manipulation"
                style={{ fontSize: '16px' }}
              />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">Quick Select:</p>
              {sortedDates.slice(0, 4).map(dateKey => (
                <button
                  key={dateKey}
                  onClick={() => handleQuickSelect(dateKey)}
                  className="block w-full text-left px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors duration-200 min-h-[44px] touch-manipulation"
                >
                  {new Date(dateKey).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </button>
              ))}
              {sortedDates.length === 0 && (
                <p className="text-sm text-gray-400 dark:text-gray-500 italic font-medium py-2">
                  No attendance records yet
                </p>
              )}
            </div>
          </div>
        )}

      <div className="p-4">
        {showExportToast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2.5 rounded-lg shadow-xl text-sm font-semibold flex items-center gap-2">
            <Download className="w-4 h-4" />
            Attendance history exported
          </div>
        )}
        {selectedDate && (
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-2 border-indigo-200 dark:border-indigo-700 rounded-lg p-4 mb-4 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-800 dark:text-indigo-300 font-bold text-base">
                  Showing records for {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold">
                  {filteredRecords.length} record{filteredRecords.length !== 1 ? 's' : ''} found
                </p>
              </div>
            </div>
          </div>
        )}

        {filteredRecords.length === 0 ? (
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg p-8 text-center shadow-lg border-2 border-indigo-200 dark:border-indigo-700">
              <Calendar className="w-12 h-12 text-indigo-400 dark:text-indigo-500 mx-auto mb-4" />
              <p className="text-gray-700 dark:text-gray-300 font-semibold mb-1">
              {selectedDate ? 'No attendance records for this date' : 'No attendance records yet'}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
              {selectedDate ? 'Try selecting a different date' : 'Start marking attendance to see your history'}
              </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSortedDates.map(dateKey => (
              <div key={dateKey} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 hover:scale-[1.01]">
                  <h3 className="font-bold text-base text-gray-900 dark:text-gray-100 mb-3">
                  {new Date(dateKey).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                  </h3>
                  <div className="space-y-2">
                  {filteredGroupedRecords[dateKey].map(record => (
                    <div key={record.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-indigo-50 dark:from-gray-700 dark:to-indigo-900/20 rounded-lg hover:from-gray-100 hover:to-indigo-100 dark:hover:from-gray-600 dark:hover:to-indigo-900/30 transition-all duration-200 border border-gray-200 dark:border-gray-600">
                      <span className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{record.subjectName}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                          {new Date(record.date).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                        {record.status === 'backfill' ? (
                          <span className="px-3 py-1 rounded-full text-xs font-bold shadow-sm bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-700 dark:text-indigo-400 border border-indigo-300 dark:border-indigo-600">
                            Previous: {record.backfill?.classesAttended ?? 0}/{record.backfill?.classesHeld ?? 0}
                          </span>
                        ) : (
                          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                          record.status === 'present'
                            ? 'bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-600'
                            : 'bg-gradient-to-r from-rose-100 to-red-100 dark:from-rose-900/30 dark:to-red-900/30 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-600'
                      }`}>
                        {record.status === 'present' ? 'Present' : 'Absent'}
                        </span>
                        )}
                      </div>
                    </div>
                  ))}
                  </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}