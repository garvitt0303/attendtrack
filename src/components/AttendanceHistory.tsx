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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center">
            <button onClick={onClose} className="mr-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
              <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">History</h1>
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
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-xs font-semibold transition-colors duration-200"
            >
              {selectedDate ? new Date(selectedDate).toLocaleDateString() : new Date().toLocaleDateString()}
            </button>
          </div>
          </div>
        </div>
        
        {/* Date Picker Dropdown */}
        {showDatePicker && (
          <div className="absolute right-3 top-14 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-4 z-10">
            <div className="mb-2">
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Select Date
              </label>
              <input
                type="date"
                max={today}
                value={selectedDate}
                onChange={(e) => handleDateSelect(e.target.value)}
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 text-sm"
              />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">Quick Select:</p>
              {sortedDates.slice(0, 4).map(dateKey => (
                <button
                  key={dateKey}
                  onClick={() => handleQuickSelect(dateKey)}
                  className="block w-full text-left px-3 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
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
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-4">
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
          <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center shadow-sm border border-gray-200 dark:border-gray-700">
              <Calendar className="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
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
              <div key={dateKey} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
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
                    <div key={record.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200">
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
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                          : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                      }`}>
                        {record.status === 'present' ? 'Present' : 'Absent'}
                        </span>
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