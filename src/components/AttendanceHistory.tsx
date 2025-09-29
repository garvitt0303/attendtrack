import React from 'react';
import { ArrowLeft, Calendar, X } from 'lucide-react';
import type { AttendanceRecord } from '../types';

interface AttendanceHistoryProps {
  records: AttendanceRecord[];
  onClose: () => void;
}

export function AttendanceHistory({ records, onClose }: AttendanceHistoryProps) {
  const [selectedDate, setSelectedDate] = React.useState<string>('');
  const [showDatePicker, setShowDatePicker] = React.useState(false);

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-950 transition-all duration-500">
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-xl border-b border-white/20 dark:border-gray-700/50">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center">
            <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
              <ArrowLeft className="w-5 h-5 text-indigo-600 dark:text-indigo-400 drop-shadow-sm" />
            </button>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">History</h1>
          </div>
          <div className="flex items-center gap-1.5">
            {selectedDate && (
              <button
                onClick={clearDateFilter}
                className="p-1.5 rounded-lg bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 hover:scale-110 active:scale-95 transition-all duration-300"
              >
                <X className="w-4 h-4 text-red-600 dark:text-red-400" />
              </button>
            )}
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-3 py-2 rounded-xl text-xs font-semibold hover:shadow-md hover:shadow-purple-500/25 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              {selectedDate ? new Date(selectedDate).toLocaleDateString() : new Date().toLocaleDateString()}
            </button>
          </div>
          </div>
        </div>
        
        {/* Date Picker Dropdown */}
        {showDatePicker && (
          <div className="absolute right-3 top-14 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-xl shadow-xl p-4 z-10 animate-in slide-in-from-top-2 duration-300">
            <div className="mb-2">
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Select Date
              </label>
              <input
                type="date"
                max={today}
                value={selectedDate}
                onChange={(e) => handleDateSelect(e.target.value)}
                className="w-full border-2 border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-500 hover:border-indigo-300 transition-all duration-300 shadow-sm text-sm"
              />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">Quick Select:</p>
              {sortedDates.slice(0, 4).map(dateKey => (
                <button
                  key={dateKey}
                  onClick={() => handleQuickSelect(dateKey)}
                  className="block w-full text-left px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 rounded-lg hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  {new Date(dateKey).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </button>
              ))}
              {sortedDates.length === 0 && (
                <p className="text-xs text-gray-400 dark:text-gray-500 italic font-medium">
                  No attendance records yet
                </p>
              )}
            </div>
          </div>
        )}

      <div className="p-4">
        {selectedDate && (
          <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 border border-blue-200/50 dark:border-blue-700/50 rounded-xl p-4 mb-4 shadow-md backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-800 dark:text-blue-300 font-bold text-base">
                  Showing records for {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold">
                  {filteredRecords.length} record{filteredRecords.length !== 1 ? 's' : ''} found
                </p>
              </div>
            </div>
          </div>
        )}

        {filteredRecords.length === 0 ? (
          <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 text-center shadow-lg border border-white/20 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <Calendar className="w-12 h-12 text-indigo-400 dark:text-indigo-500 mx-auto mb-4 animate-pulse group-hover:scale-110 transition-transform duration-300" />
              <p className="text-gray-700 dark:text-gray-300 font-semibold mb-1">
              {selectedDate ? 'No attendance records for this date' : 'No attendance records yet'}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
              {selectedDate ? 'Try selecting a different date' : 'Start marking attendance to see your history'}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSortedDates.map(dateKey => (
              <div key={dateKey} className="group relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-md p-4 border border-white/20 dark:border-gray-700/50 hover:shadow-lg hover:scale-[1.01] transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="font-bold text-base text-gray-900 dark:text-gray-100 mb-3 bg-gradient-to-r from-gray-900 to-indigo-700 dark:from-gray-100 dark:to-indigo-300 bg-clip-text">
                  {new Date(dateKey).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                  </h3>
                  <div className="space-y-2">
                  {filteredGroupedRecords[dateKey].map(record => (
                    <div key={record.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-slate-700 rounded-lg hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 transition-all duration-300 shadow-sm">
                      <span className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{record.subjectName}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                          {new Date(record.date).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                        record.status === 'present' 
                          ? 'bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 text-green-700 dark:text-green-400' 
                          : 'bg-gradient-to-r from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 text-red-700 dark:text-red-400'
                      }`}>
                        {record.status === 'present' ? 'Present' : 'Absent'}
                        </span>
                      </div>
                    </div>
                  ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}