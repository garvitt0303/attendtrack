import type { AttendanceRecord, Subject } from '../types';

function escapeCsv(value: string | number): string {
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function exportAttendanceCsv(subjects: Subject[], records: AttendanceRecord[]): void {
  const lines: string[] = [];

  lines.push('ATTENDANCE SUMMARY');
  lines.push('Subject,Description,Classes Held,Classes Attended,Percentage (%)');
  for (const subject of subjects) {
    const percentage =
      subject.classesHeld > 0
        ? ((subject.classesAttended / subject.classesHeld) * 100).toFixed(1)
        : '0.0';
    lines.push(
      [subject.name, subject.description || '', subject.classesHeld, subject.classesAttended, percentage]
        .map(escapeCsv)
        .join(',')
    );
  }

  lines.push('');
  lines.push('ATTENDANCE HISTORY');
  lines.push('Date,Time,Subject,Status');
  const sortedRecords = [...records].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  for (const record of sortedRecords) {
    const d = new Date(record.date);
    const status =
      record.status === 'backfill'
        ? `Previous (${record.backfill?.classesAttended ?? 0}/${record.backfill?.classesHeld ?? 0})`
        : record.status === 'present'
          ? 'Present'
          : 'Absent';
    lines.push(
      [
        d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        record.subjectName,
        status,
      ]
        .map(escapeCsv)
        .join(',')
    );
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `attendance-export-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
