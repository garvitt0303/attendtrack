import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { SUBJECT_COLORS } from '../types';

interface AddSubjectModalProps {
  onClose: () => void;
  onAdd: (data: { name: string; description: string; color: string; classesHeld: number; classesAttended: number }) => void;
}

export default function AddSubjectModal({ onClose, onAdd }: AddSubjectModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState<string>(SUBJECT_COLORS[0]);
  const [classesHeld, setClassesHeld] = useState(0);
  const [classesAttended, setClassesAttended] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && classesAttended <= classesHeld) {
      onAdd({
        name: name.trim(),
        description: description.trim(),
        color,
        classesHeld,
        classesAttended,
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md shadow-2xl border-2 border-indigo-200 dark:border-indigo-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Add New Subject
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="subject-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Subject Name
            </label>
            <input
              id="subject-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter subject name"
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:bg-gray-700 dark:text-white transition-colors text-base min-h-[44px] touch-manipulation"
              style={{ fontSize: '16px' }}
              required
            />
          </div>

          <div>
            <label htmlFor="subject-description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description <span className="font-normal text-gray-400 dark:text-gray-500">(optional)</span>
            </label>
            <textarea
              id="subject-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Professor, room, schedule notes"
              rows={2}
              maxLength={200}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:bg-gray-700 dark:text-white transition-colors text-base min-h-[44px] touch-manipulation resize-none"
              style={{ fontSize: '16px' }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Color
            </label>
            <div className="flex flex-wrap gap-2.5">
              {SUBJECT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Select color ${c}`}
                  onClick={() => setColor(c)}
                  className={`w-9 h-9 rounded-full transition-all duration-200 active:scale-95 ${
                    color === c
                      ? 'ring-2 ring-offset-2 ring-gray-900 dark:ring-white dark:ring-offset-gray-800 scale-110'
                      : 'hover:scale-110 opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="classes-held" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Total Classes Held
            </label>
            <input
              id="classes-held"
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              min="0"
              value={classesHeld}
              onChange={(e) => {
                const value = e.target.value;
                if (value === '' || value === '0') {
                  setClassesHeld(0);
                } else {
                  const numValue = parseInt(value, 10);
                  if (!isNaN(numValue) && numValue >= 0) {
                    setClassesHeld(numValue);
                  }
                }
              }}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:bg-gray-700 dark:text-white transition-colors text-base min-h-[44px] touch-manipulation"
              style={{ fontSize: '16px' }}
              required
            />
          </div>

          <div>
            <label htmlFor="classes-attended" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Classes Attended
            </label>
            <input
              id="classes-attended"
              type="number"
              inputMode="numeric"
              pattern="[0-9]*"
              min="0"
              max={classesHeld}
              value={classesAttended}
              onChange={(e) => {
                const value = e.target.value;
                if (value === '' || value === '0') {
                  setClassesAttended(0);
                } else {
                  const numValue = parseInt(value, 10);
                  if (!isNaN(numValue) && numValue >= 0) {
                    setClassesAttended(Math.min(classesHeld, numValue));
                  }
                }
              }}
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:bg-gray-700 dark:text-white transition-colors text-base min-h-[44px] touch-manipulation"
              style={{ fontSize: '16px' }}
              required
            />
          </div>

          {classesAttended > classesHeld && (
            <div className="text-red-600 dark:text-red-400 text-sm font-medium">
              Classes attended cannot exceed classes held
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim() || classesAttended > classesHeld}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 hover:scale-105 transition-all duration-200 font-medium shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Plus className="w-4 h-4" />
              Add Subject
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}