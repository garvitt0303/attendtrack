import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  Check,
  Edit3,
  Eye,
  FileText,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Subject } from '../types';

interface UploadedTimetable {
  type: 'image' | 'pdf';
  data: string;
  name: string;
  uploadedAt: string;
}

interface TimetableEntry {
  id: string;
  subjectId: string;
  subjectName: string;
  day: number;
  startTime: string;
  endTime: string;
  room: string;
}

interface TimetableSettingsProps {
  subjects: Subject[];
}

interface EntryDraft {
  subjectId: string;
  subjectName: string;
  day: number;
  startTime: string;
  endTime: string;
  room: string;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MAX_DATA_LENGTH = 3_500_000;
const EMPTY_DRAFT: EntryDraft = {
  subjectId: '',
  subjectName: '',
  day: 0,
  startTime: '09:00',
  endTime: '10:00',
  room: '',
};

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxDimension = 1400;
        const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext('2d');
        if (!context) {
          reject(new Error('Could not process this image.'));
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      image.onerror = () => reject(new Error('Could not read this image.'));
      image.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Could not read this file.'));
    reader.readAsDataURL(file);
  });
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Could not read this file.'));
    reader.readAsDataURL(file);
  });
}

function getTimeValue(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function TimetableSettings({ subjects }: TimetableSettingsProps) {
  const [mode, setMode] = useState<'create' | 'upload'>('create');
  const [entries, setEntries] = useLocalStorage<TimetableEntry[]>('college-timetable-entries', []);
  const [uploadedTimetable, setUploadedTimetable] = useLocalStorage<UploadedTimetable | null>('college-timetable', null);
  const [activeDay, setActiveDay] = useState(0);
  const [draft, setDraft] = useState<EntryDraft>({ ...EMPTY_DRAFT, subjectId: subjects[0]?.id || '' });
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [plannerError, setPlannerError] = useState('');
  const [isViewing, setIsViewing] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isSavingUpload, setIsSavingUpload] = useState(false);
  const [pdfViewUrl, setPdfViewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const entriesForDay = entries
    .filter((entry) => entry.day === activeDay)
    .sort((a, b) => getTimeValue(a.startTime) - getTimeValue(b.startTime));

  const selectSubject = (subjectId: string) => {
    const subject = subjects.find((item) => item.id === subjectId);
    setDraft((current) => ({
      ...current,
      subjectId,
      subjectName: subject?.name || '',
    }));
  };

  const resetDraft = () => {
    setDraft({ ...EMPTY_DRAFT, subjectId: subjects[0]?.id || '', day: activeDay });
    setEditingEntryId(null);
    setPlannerError('');
  };

  const saveEntry = () => {
    const subjectName = draft.subjectId === 'custom' ? draft.subjectName.trim() : subjects.find((subject) => subject.id === draft.subjectId)?.name;
    if (!subjectName) {
      setPlannerError('Choose a subject or enter a class name.');
      return;
    }
    if (getTimeValue(draft.endTime) <= getTimeValue(draft.startTime)) {
      setPlannerError('End time must be after the start time.');
      return;
    }

    const entry: TimetableEntry = {
      id: editingEntryId || crypto.randomUUID(),
      subjectId: draft.subjectId,
      subjectName,
      day: draft.day,
      startTime: draft.startTime,
      endTime: draft.endTime,
      room: draft.room.trim(),
    };

    setEntries((current) => editingEntryId
      ? current.map((item) => (item.id === editingEntryId ? entry : item))
      : [...current, entry]
    );
    setActiveDay(draft.day);
    resetDraft();
  };

  const editEntry = (entry: TimetableEntry) => {
    setActiveDay(entry.day);
    setDraft({
      subjectId: entry.subjectId,
      subjectName: entry.subjectName,
      day: entry.day,
      startTime: entry.startTime,
      endTime: entry.endTime,
      room: entry.room,
    });
    setEditingEntryId(entry.id);
    setPlannerError('');
  };

  const deleteEntry = (id: string) => {
    setEntries((current) => current.filter((entry) => entry.id !== id));
    if (editingEntryId === id) resetDraft();
  };

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploadError('');
    setIsSavingUpload(true);
    try {
      const isImage = file.type.startsWith('image/');
      const isPdf = file.type === 'application/pdf';
      if (!isImage && !isPdf) {
        setUploadError('Please choose an image or PDF file.');
        return;
      }

      const data = isImage ? await compressImage(file) : await readAsDataUrl(file);
      if (data.length > MAX_DATA_LENGTH) {
        setUploadError('This file is too large to store on your device. Try a smaller image.');
        return;
      }

      setUploadedTimetable({
        type: isImage ? 'image' : 'pdf',
        data,
        name: file.name,
        uploadedAt: new Date().toISOString(),
      });
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed. Please try again.');
    } finally {
      setIsSavingUpload(false);
    }
  };

  const openViewer = () => {
    if (!uploadedTimetable) return;
    if (uploadedTimetable.type === 'pdf') {
      fetch(uploadedTimetable.data)
        .then((response) => response.blob())
        .then((blob) => {
          setPdfViewUrl(URL.createObjectURL(blob));
          setIsViewing(true);
        })
        .catch(() => setUploadError('Could not open the timetable.'));
    } else {
      setIsViewing(true);
    }
  };

  const closeViewer = () => {
    setIsViewing(false);
    if (pdfViewUrl) {
      URL.revokeObjectURL(pdfViewUrl);
      setPdfViewUrl(null);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
        <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">College Timetable</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Create a weekly plan or keep an uploaded copy.</p>
      </div>

      <div className="p-4">
        <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 mb-4">
          <button
            onClick={() => setMode('create')}
            className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${mode === 'create' ? 'bg-white dark:bg-gray-600 text-indigo-700 dark:text-indigo-300 shadow-sm' : 'text-gray-500 dark:text-gray-300'}`}
          >
            Create timetable
          </button>
          <button
            onClick={() => setMode('upload')}
            className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${mode === 'upload' ? 'bg-white dark:bg-gray-600 text-indigo-700 dark:text-indigo-300 shadow-sm' : 'text-gray-500 dark:text-gray-300'}`}
          >
            Upload timetable
          </button>
        </div>

        {mode === 'create' ? (
          <div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {DAYS.map((day, index) => (
                <button
                  key={day}
                  onClick={() => {
                    setActiveDay(index);
                    setDraft((current) => ({ ...current, day: index }));
                  }}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors ${activeDay === index ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'}`}
                >
                  {day}
                </button>
              ))}
            </div>

            <div className="border-2 border-indigo-100 dark:border-indigo-800 rounded-lg p-3 mb-3 bg-indigo-50/40 dark:bg-indigo-900/10">
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                  {editingEntryId ? 'Edit class' : `Add a class on ${DAYS[draft.day]}`}
                </p>
                {editingEntryId && (
                  <button onClick={resetDraft} className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
                    Cancel
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                <select
                  value={draft.subjectId}
                  onChange={(event) => selectSubject(event.target.value)}
                  className="w-full px-3 py-2.5 border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                >
                  <option value="">Choose a subject</option>
                  {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
                  <option value="custom">Custom class name</option>
                </select>
                {draft.subjectId === 'custom' && (
                  <input
                    value={draft.subjectName}
                    onChange={(event) => setDraft((current) => ({ ...current, subjectName: event.target.value }))}
                    placeholder="Enter class name"
                    className="w-full px-3 py-2.5 border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                  />
                )}
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                    Start time
                    <input type="time" value={draft.startTime} onChange={(event) => setDraft((current) => ({ ...current, startTime: event.target.value }))} className="mt-1 w-full px-2 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm" />
                  </label>
                  <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                    End time
                    <input type="time" value={draft.endTime} onChange={(event) => setDraft((current) => ({ ...current, endTime: event.target.value }))} className="mt-1 w-full px-2 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm" />
                  </label>
                </div>
                <input
                  value={draft.room}
                  onChange={(event) => setDraft((current) => ({ ...current, room: event.target.value }))}
                  placeholder="Room or notes (optional)"
                  className="w-full px-3 py-2.5 border-2 border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                />
                {plannerError && <p className="text-xs text-red-600 dark:text-red-400 font-medium">{plannerError}</p>}
                <button onClick={saveEntry} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-sm hover:from-indigo-700 hover:to-purple-700 transition-colors">
                  {editingEntryId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {editingEntryId ? 'Save changes' : 'Add class'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-bold text-gray-900 dark:text-gray-100">{DAYS[activeDay]} schedule</p>
              <span className="text-xs text-gray-500 dark:text-gray-400">{entriesForDay.length} class{entriesForDay.length !== 1 ? 'es' : ''}</span>
            </div>
            {entriesForDay.length === 0 ? (
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-5 text-center">
                <Calendar className="w-7 h-7 text-gray-400 mx-auto mb-2" />
                <p className="text-xs text-gray-500 dark:text-gray-400">No classes scheduled for {DAYS[activeDay]}.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {entriesForDay.map((entry) => {
                  const subject = subjects.find((item) => item.id === entry.subjectId);
                  return (
                    <div key={entry.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/40">
                      <span className="w-2.5 h-10 rounded-full flex-shrink-0" style={{ backgroundColor: subject?.color || '#6366f1' }} />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm truncate">{entry.subjectName}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{entry.startTime} – {entry.endTime}{entry.room ? ` · ${entry.room}` : ''}</p>
                      </div>
                      <button onClick={() => editEntry(entry)} className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg" aria-label={`Edit ${entry.subjectName}`}>
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => deleteEntry(entry.id)} className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg" aria-label={`Delete ${entry.subjectName}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3 text-center">{entries.length} class{entries.length !== 1 ? 'es' : ''} scheduled this week</p>
          </div>
        ) : (
          <div>
            {!uploadedTimetable ? (
              <button onClick={() => fileInputRef.current?.click()} disabled={isSavingUpload} className="w-full border-2 border-dashed border-indigo-300 dark:border-indigo-600 rounded-lg p-6 text-center hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 active:scale-[0.99] transition-all duration-200 disabled:opacity-50">
                <Upload className="w-8 h-8 text-indigo-400 dark:text-indigo-500 mx-auto mb-2" />
                <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{isSavingUpload ? 'Saving…' : 'Upload your timetable'}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Image or PDF file</p>
              </button>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-3">
                  {uploadedTimetable.type === 'image' ? <img src={uploadedTimetable.data} alt="Timetable preview" className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200 dark:border-gray-600" /> : <div className="w-16 h-16 rounded-lg border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center bg-gray-50 dark:bg-gray-700"><FileText className="w-8 h-8 text-indigo-500" /></div>}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm truncate">{uploadedTimetable.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Uploaded {new Date(uploadedTimetable.uploadedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={openViewer} className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-lg font-semibold text-xs"><Eye className="w-4 h-4" />View</button>
                  <button onClick={() => fileInputRef.current?.click()} disabled={isSavingUpload} className="flex-1 flex items-center justify-center gap-1.5 border-2 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300 py-2.5 rounded-lg font-semibold text-xs disabled:opacity-50"><RefreshCw className="w-4 h-4" />Replace</button>
                  <button onClick={() => setUploadedTimetable(null)} className="flex items-center justify-center border-2 border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 px-3 rounded-lg" aria-label="Remove timetable"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            )}
            {uploadError && <div className="mt-3 flex items-start gap-2 p-3 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-lg"><AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" /><p className="text-xs text-red-700 dark:text-red-300 font-medium">{uploadError}</p></div>}
            <input ref={fileInputRef} type="file" accept="image/*,application/pdf" onChange={handleFile} className="hidden" />
          </div>
        )}
      </div>

      {isViewing && uploadedTimetable && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col">
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-2 min-w-0"><Calendar className="w-5 h-5 text-white flex-shrink-0" /><p className="text-white font-semibold text-sm truncate">{uploadedTimetable.name}</p></div>
            <button onClick={closeViewer} className="p-2 rounded-lg bg-white/20 hover:bg-white/30" aria-label="Close viewer"><X className="w-5 h-5 text-white" /></button>
          </div>
          <div className="flex-1 overflow-auto p-4 pt-0">
            {uploadedTimetable.type === 'image' ? <img src={uploadedTimetable.data} alt="College timetable" className="max-w-full h-auto mx-auto rounded-lg" /> : pdfViewUrl ? <iframe src={pdfViewUrl} title="College timetable" className="w-full h-full rounded-lg bg-white" /> : <p className="text-white/70 text-sm text-center mt-10">Loading timetable…</p>}
          </div>
        </div>
      )}
    </div>
  );
}
