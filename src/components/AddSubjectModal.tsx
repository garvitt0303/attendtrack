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
    <div className="fixed inset-0 bg-black/60 dark:bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20 dark:border-gray-700/50 animate-in slide-in-from-bottom-4 duration-500">
        {step === 'name' ? (
          <>
            <div className="flex items-center justify-between p-6 border-b border-gray-200/50 dark:border-gray-700/50">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Add New Subject</h2>
              <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-110 active:scale-95">
                <X className="w-6 h-6 text-gray-400 dark:text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8">
              <div className="mb-6">
                <label className="block text-gray-700 dark:text-gray-300 mb-3 font-semibold">Subject Name</label>
                <input
                  type="text"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                  className="w-full border-2 border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm text-gray-900 dark:text-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 focus:border-indigo-500 hover:border-indigo-300 transition-all duration-300 shadow-sm text-lg"
                  placeholder="Enter subject name"
                  autoFocus
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-4 rounded-2xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!subjectName.trim()}
                  className="relative flex-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700 text-white py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-purple-500/25 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="relative z-10">Next</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between p-6 border-b border-gray-200/50 dark:border-gray-700/50">
              <button onClick={() => setStep('name')} className="p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300 hover:scale-110 active:scale-95">
                <ArrowLeft className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </button>
              <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Classes happened already?</h2>
              <button onClick={handleSkip} className="text-indigo-600 dark:text-indigo-400 font-semibold px-3 py-1 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-300">
                Skip
              </button>
            </div>
            <div className="p-8">
              <p className="text-gray-700 dark:text-gray-300 text-center mb-10 font-medium">
                No problem! Ask your teachers for some info and get started!
              </p>
              
              <div className="space-y-10">
                <div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 text-center font-semibold">Number of Classes Held</p>
                  <div className="flex items-center justify-center gap-10">
                    <button 
                      type="button"
                      onClick={() => setClassesHeld(Math.max(0, classesHeld - 1))}
                      className="w-16 h-16 rounded-2xl border-3 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      <Minus className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                    </button>
                    <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl px-8 py-4 shadow-inner">
                      <span className="text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{classesHeld}</span>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setClassesHeld(classesHeld + 1)}
                      className="w-16 h-16 rounded-2xl border-3 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 hover:scale-110 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      <Plus className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 text-center">Number of Classes Attended</p>
                  <div className="flex items-center justify-center gap-8">
                    <button 
                      type="button"
                      onClick={() => setClassesAttended(Math.max(0, Math.min(classesAttended - 1, classesHeld)))}
                      className="w-12 h-12 rounded-full border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
                    >
                      <Minus className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </button>
                    <span className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">{Math.min(classesAttended, classesHeld)}</span>
                    <button 
                      type="button"
                      onClick={() => setClassesAttended(Math.min(classesAttended + 1, classesHeld))}
                      className="w-12 h-12 rounded-full border-2 border-indigo-600 dark:border-indigo-400 flex items-center justify-center hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200"
                    >
                      <Plus className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="relative w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700 text-white py-5 rounded-2xl font-bold hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105 active:scale-95 mt-10 transition-all duration-300 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <span className="relative z-10">Add Subject</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}