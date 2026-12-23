import React, { useRef, useState } from 'react';
import { Calendar, Upload, Trash2, Eye, RefreshCw, AlertTriangle, X, FileText } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface Timetable {
  type: 'image' | 'pdf';
  data: string;
  name: string;
  uploadedAt: string;
}

// Rough safe ceiling: localStorage typically allows ~5MB total per origin
const MAX_DATA_LENGTH = 3_500_000;

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1400;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not process image'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Could not read this image'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Could not read this file'));
    reader.readAsDataURL(file);
  });
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Could not read this file'));
    reader.readAsDataURL(file);
  });
}

export function TimetableSettings() {
  const [timetable, setTimetable] = useLocalStorage<Timetable | null>('college-timetable', null);
  const [isViewing, setIsViewing] = useState(false);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [pdfViewUrl, setPdfViewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setError('');
    setIsSaving(true);
    try {
      const isImage = file.type.startsWith('image/');
      const isPdf = file.type === 'application/pdf';
      if (!isImage && !isPdf) {
        setError('Please choose an image or PDF file.');
        return;
      }

      const data = isImage ? await compressImage(file) : await readAsDataUrl(file);
      if (data.length > MAX_DATA_LENGTH) {
        setError('This file is too large to store on your device. Try a smaller image.');
        return;
      }

      setTimetable({
        type: isImage ? 'image' : 'pdf',
        data,
        name: file.name,
        uploadedAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const openViewer = () => {
    if (!timetable) return;
    if (timetable.type === 'pdf') {
      fetch(timetable.data)
        .then((res) => res.blob())
        .then((blob) => {
          setPdfViewUrl(URL.createObjectURL(blob));
          setIsViewing(true);
        })
        .catch(() => setError('Could not open the timetable.'));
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

  const removeTimetable = () => {
    setTimetable(null);
    closeViewer();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
        <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">College Timetable</p>
      </div>
      <div className="p-4">
        {!timetable ? (
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isSaving}
            className="w-full border-2 border-dashed border-indigo-300 dark:border-indigo-600 rounded-lg p-6 text-center hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 active:scale-[0.99] transition-all duration-200 disabled:opacity-50"
          >
            <Upload className="w-8 h-8 text-indigo-400 dark:text-indigo-500 mx-auto mb-2" />
            <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
              {isSaving ? 'Saving…' : 'Upload your timetable'}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Image or PDF file</p>
          </button>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-3">
              {timetable.type === 'image' ? (
                <img
                  src={timetable.data}
                  alt="Timetable preview"
                  className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200 dark:border-gray-600"
                />
              ) : (
                <div className="w-16 h-16 rounded-lg border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center bg-gray-50 dark:bg-gray-700">
                  <FileText className="w-8 h-8 text-indigo-500" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm truncate">{timetable.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Uploaded {new Date(timetable.uploadedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={openViewer}
                className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-2.5 rounded-lg font-semibold text-xs transition-all duration-200"
              >
                <Eye className="w-4 h-4" />
                View
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isSaving}
                className="flex-1 flex items-center justify-center gap-1.5 border-2 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300 py-2.5 rounded-lg font-semibold text-xs hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors duration-200 disabled:opacity-50"
              >
                <RefreshCw className="w-4 h-4" />
                Replace
              </button>
              <button
                onClick={removeTimetable}
                className="flex items-center justify-center gap-1.5 border-2 border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 px-3 py-2.5 rounded-lg font-semibold text-xs hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200"
                aria-label="Remove timetable"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-3 flex items-start gap-2 p-3 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-red-700 dark:text-red-300 font-medium">{error}</p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,application/pdf"
          onChange={handleFile}
          className="hidden"
        />
      </div>

      {/* Full-screen viewer */}
      {isViewing && timetable && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col">
          <div className="flex items-center justify-between p-3">
            <div className="flex items-center gap-2 min-w-0">
              <Calendar className="w-5 h-5 text-white flex-shrink-0" />
              <p className="text-white font-semibold text-sm truncate">{timetable.name}</p>
            </div>
            <button
              onClick={closeViewer}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
              aria-label="Close viewer"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
          <div className="flex-1 overflow-auto p-4 pt-0">
            {timetable.type === 'image' ? (
              <img src={timetable.data} alt="College timetable" className="max-w-full h-auto mx-auto rounded-lg" />
            ) : pdfViewUrl ? (
              <iframe src={pdfViewUrl} title="College timetable" className="w-full h-full rounded-lg bg-white" />
            ) : (
              <p className="text-white/70 text-sm text-center mt-10">Loading timetable…</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
