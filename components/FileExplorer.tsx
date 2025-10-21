
import React, { useRef } from 'react';
import type { CodeFile } from '../types';
import { UploadIcon, FileIcon } from './icons';

interface FileExplorerProps {
  files: CodeFile[];
  selectedFile: CodeFile | null;
  onFileSelect: (file: CodeFile) => void;
  onZipUpload: (file: File) => void;
  isLoading: boolean;
}

const FileUploader: React.FC<{ onZipUpload: (file: File) => void; isLoading: boolean }> = ({ onZipUpload, isLoading }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onZipUpload(file);
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer.files?.[0];
        if (file && file.type === "application/zip") {
            onZipUpload(file);
        }
    };

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };

    return (
        <div 
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-600 rounded-lg text-center cursor-pointer hover:border-cyan-400 hover:bg-slate-800 transition-colors duration-200"
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".zip"
                onChange={handleFileChange}
                disabled={isLoading}
            />
            <UploadIcon className="h-10 w-10 text-slate-500 mb-3" />
            <p className="font-semibold text-gray-300">Drop a .zip file here</p>
            <p className="text-sm text-slate-400">or click to browse</p>
        </div>
    );
};


export const FileExplorer: React.FC<FileExplorerProps> = ({ files, selectedFile, onFileSelect, onZipUpload, isLoading }) => {
  return (
    <div className="bg-slate-850 rounded-lg h-full flex flex-col p-4 shadow-lg">
      <h2 className="text-lg font-bold mb-4 text-gray-100 border-b border-slate-700 pb-2">Project Files</h2>
      {files.length === 0 ? (
        <div className="flex-grow flex flex-col justify-center">
            <FileUploader onZipUpload={onZipUpload} isLoading={isLoading} />
        </div>
      ) : (
        <ul className="overflow-y-auto flex-grow pr-1">
          {files.map((file) => (
            <li key={file.path}>
              <button
                onClick={() => onFileSelect(file)}
                className={`w-full text-left p-2 rounded-md flex items-center gap-2 text-sm transition-colors duration-150 ${
                  selectedFile?.path === file.path
                    ? 'bg-cyan-500/20 text-cyan-300 font-semibold'
                    : 'text-slate-300 hover:bg-slate-700/50'
                }`}
              >
                <FileIcon className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">{file.path}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
