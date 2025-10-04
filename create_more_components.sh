#!/bin/bash

# AddSubjectModal
cat > src/components/AddSubjectModal.tsx << 'EOF'
import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';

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
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-md">
      <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full">
        {step === 'name' ? (
          <>
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold">Add New Subject</h2>
              <button onClick={onClose} className="p-2 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <input
                type="text"
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
                className="w-full border-2 rounded-xl px-4 py-3 mb-4"
                placeholder="Enter subject name"
                autoFocus
              />
              <div className="flex gap-3">
                <button type="button" onClick={onClose} className="flex-1 border-2 py-3 rounded-xl">
                  Cancel
                </button>
                <button type="submit" disabled={!subjectName.trim()} className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl">
                  Next
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between p-4 border-b">
              <button onClick={() => setStep('name')} className="p-2 rounded-lg">
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-bold">Classes happened already?</h2>
              <button onClick={handleSkip} className="text-indigo-600 font-semibold">
                Skip
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center gap-6 mb-4">
                <button onClick={() => setClassesHeld(Math.max(0, classesHeld - 1))} className="w-10 h-10 rounded-full border-2">
                  <Minus className="w-4 h-4 mx-auto" />
                </button>
                <input
                  type="number"
                  value={classesHeld}
                  onChange={(e) => setClassesHeld(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-20 text-center text-3xl font-bold"
                />
                <button onClick={() => setClassesHeld(classesHeld + 1)} className="w-10 h-10 rounded-full border-2">
                  <Plus className="w-4 h-4 mx-auto" />
                </button>
              </div>
              <div className="flex items-center justify-center gap-6 mb-4">
                <button onClick={() => setClassesAttended(Math.max(0, Math.min(classesAttended - 1, classesHeld)))} className="w-10 h-10 rounded-full border-2">
                  <Minus className="w-4 h-4 mx-auto" />
                </button>
                <input
                  type="number"
                  value={Math.min(classesAttended, classesHeld)}
                  onChange={(e) => setClassesAttended(Math.max(0, Math.min(parseInt(e.target.value) || 0, classesHeld)))}
                  className="w-20 text-center text-3xl font-bold"
                />
                <button onClick={() => setClassesAttended(Math.min(classesAttended + 1, classesHeld))} className="w-10 h-10 rounded-full border-2">
                  <Plus className="w-4 h-4 mx-auto" />
                </button>
              </div>
              <button onClick={handleSubmit} className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold">
                Add Subject
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
EOF

echo "AddSubjectModal created"
