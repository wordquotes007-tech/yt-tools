export interface Timestamp {
  time: string;
  title: string;
}

export function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }

  return null;
}

export function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

export function parseTime(timeStr: string): number {
  const parts = timeStr.split(':').map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  } else if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0];
}

export function generateSampleTimestamps(duration: number = 600): Timestamp[] {
  const samples = [
    { time: '0:00', title: 'Introduction' },
    { time: '0:45', title: 'Main Content Begins' },
    { time: '2:30', title: 'Key Points Discussion' },
    { time: '5:15', title: 'Detailed Explanation' },
    { time: '8:00', title: 'Summary & Conclusion' },
  ];

  return samples.filter(s => parseTime(s.time) < duration);
}

export function formatTimestampsForYouTube(timestamps: Timestamp[]): string {
  return timestamps
    .map(t => `${t.time} - ${t.title}`)
    .join('\n');
}

export function downloadAsText(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
