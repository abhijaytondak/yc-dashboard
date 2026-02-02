import { FileText, File, Trash2 } from 'lucide-react';

interface FileCardProps {
  file: File;
  onRemove: () => void;
}

// Function to get file icon and color based on extension
function getFileIconAndColor(filename: string) {
  const extension = filename.split('.').pop()?.toLowerCase();

  switch (extension) {
    case 'pptx':
    case 'ppt':
      return {
        color: 'bg-[#d14524]', // PowerPoint orange/red
        icon: 'P',
        textColor: 'text-white',
      };
    case 'xlsx':
    case 'xls':
      return {
        color: 'bg-[#1d6f42]', // Excel green
        icon: 'X',
        textColor: 'text-white',
      };
    case 'docx':
    case 'doc':
      return {
        color: 'bg-[#2b579a]', // Word blue
        icon: 'W',
        textColor: 'text-white',
      };
    case 'pdf':
      return {
        color: 'bg-[#f40f02]', // PDF red
        icon: 'P',
        textColor: 'text-white',
      };
    default:
      return {
        color: 'bg-[#737373]', // Default gray
        icon: 'F',
        textColor: 'text-white',
      };
  }
}

// Function to format file size
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

export function FileCard({ file, onRemove }: FileCardProps) {
  const { color, icon, textColor } = getFileIconAndColor(file.name);
  const fileSize = formatFileSize(file.size);
  const lastModified = new Date(file.lastModified).toLocaleDateString();

  return (
    <div className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-white p-4 shadow-xl shadow-indigo-600/5 transition-all hover:scale-[1.01] border-l-4 border-l-green-500">
      <div className="flex items-center gap-4">
        {/* File Icon */}
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl shadow-inner ${color}`}
        >
          <span className={`text-xl font-black ${textColor}`}>{icon}</span>
        </div>

        {/* File Info */}
        <div>
          <p className="text-sm font-black text-black tracking-tight">{file.name}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{fileSize}</span>
            <span className="w-1 h-1 rounded-full bg-gray-200" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Modified: {lastModified}</span>
            <div className="ml-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-green-50">
              <div className="w-1 h-1 rounded-full bg-green-500" />
              <span className="text-[9px] font-black text-green-600 uppercase tracking-tighter">Validated</span>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Button */}
      <button
        onClick={onRemove}
        className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-300 transition-all hover:bg-red-50 hover:text-red-500"
        aria-label="Remove file"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
