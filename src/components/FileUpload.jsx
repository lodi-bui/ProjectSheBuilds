import { Upload, File, CheckCircle, AlertCircle } from 'lucide-react';

export const FileUpload = ({ fileInfo, onFileSelect }) => {
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  const handleFileInput = (e) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Upload Data</h2>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer"
      >
        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={handleFileInput}
          className="hidden"
          id="file-input"
        />
        <label htmlFor="file-input" className="cursor-pointer">
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-1">Drop file here or click to browse</p>
          <p className="text-xs text-gray-400">Supports CSV, XLSX</p>
        </label>
      </div>

      {fileInfo && (
        <div className="mt-3 p-3 bg-gray-50 rounded-lg flex items-center gap-3">
          <File className="w-5 h-5 text-blue-600" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{fileInfo.name}</p>
            <p className="text-xs text-gray-500">{formatFileSize(fileInfo.size)}</p>
          </div>
          {fileInfo.status === 'ready' && <CheckCircle className="w-5 h-5 text-green-600" />}
          {fileInfo.status === 'error' && <AlertCircle className="w-5 h-5 text-red-600" />}
          {fileInfo.status === 'processing' && (
            <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          )}
        </div>
      )}
    </div>
  );
};
