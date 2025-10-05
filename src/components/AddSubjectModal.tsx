import React, { useState } from 'react';
import { X, Plus, Minus, ArrowLeft } from 'lucide-react';

interface AddSubjectModalProps {
  onAdd: (name: string, classesHeld: number, classesAttended: number) => void;
  onClose: () => void;
}

export function AddSubjectModal({ onAdd, onClose }: AddSubjectModalProps) {
  const [subjectName, setSubjectName] = useState('');
  const [classesHeld, setClassesHeld] = useState(8);
  const [classesAttended, setClassesAttended] = useState(6);
  const [step, setStep] = useState<'name' | 'existing'>('name');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subjectName.trim()) {
      if (step === 'name') {
        setStep('existing');
      } else {
        onAdd(subjectName.trim(), classesHeld, classesAttended);
        onClose();
      }
    }
  };

  const handleSkip = () => {
    if (subjectName.trim()) {
      onAdd(subjectName.trim(), 0, 0);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto shadow-xl border border-gray-200 dark:border-gray-700">
        {step === 'name' ? (
          <>
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Add New Subject</h2>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
                <X className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-4">
                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold text-sm">Subject Name</label>
                <input
                  type="text"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                  className="w-full border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                  placeholder="Enter subject name"
                  autoFocus
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!subjectName.trim()}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Next
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <button onClick={() => setStep('name')} className="p-2 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/20 transition-colors duration-200">
                <ArrowLeft className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </button>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Classes happened already?</h2>
              <button onClick={handleSkip} className="text-indigo-600 dark:text-indigo-400 font-semibold px-2 py-1 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors duration-200 text-sm">
                Skip
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-700 dark:text-gray-300 text-center mb-6 font-medium text-sm">
                No problem! Ask your teachers for some info and get started!
              </p>
              
              <div className="space-y-6">
                <div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 text-center font-semibold text-sm">Number of Classes Held</p>
                  <div className="flex items-center justify-center gap-6">
                    <button 
                      type="button"
                      onClick={() => setClassesHeld(Math.max(0, classesHeld - 1))}
                      className="w-12 h-12 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      <Minus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-lg px-6 py-3">
                      <span className="text-4xl font-bold text-gray-900 dark:text-gray-100">{classesHeld}</span>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setClassesHeld(classesHeld + 1)}
                      className="w-12 h-12 rounded-lg border border-gray-300 dark:border-gray-600 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      <Plus className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-gray-700 dark:text-gray-300 mb-3 text-center text-sm">Number of Classes Attended</p>
                  <div className="flex items-center justify-center gap-6">
                    <button 
                      type="button"
                    className="w-12 h-12 rounded-lg border-2 border-blue-300 dark:border-blue-600 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                      className="w-10 h-10 rounded-full border-2 border-emerald-300 dark:border-emerald-600 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                    <Minus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <Minus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <div className="bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-lg px-6 py-3 border-2 border-blue-200 dark:border-blue-700">
                    <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{Math.min(classesAttended, classesHeld)}</span>
                    <button 
                      type="button"
                      onClick={() => setClassesAttended(Math.min(classesAttended + 1, classesHeld))}
                      className="w-10 h-10 rounded-full border-2 border-emerald-300 dark:border-emerald-600 flex items-center justify-center hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                    className="w-12 h-12 rounded-lg border-2 border-blue-300 dark:border-blue-600 flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-200"
                      <Plus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <Plus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 rounded-lg font-semibold mt-6 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Add Subject
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}