
import React, { useState, useCallback } from 'react';
import { FileExplorer } from './components/FileExplorer';
import { CodeComparison } from './components/CodeComparison';
import { ControlPanel } from './components/ControlPanel';
import { Loader } from './components/Loader';
import { reviewCode } from './services/geminiService';
import { readZipFile } from './utils/zipReader';
import { LogoIcon } from './components/icons';
import type { CodeFile, ReviewResult } from './types';
import { SUPPORTED_LANGUAGES } from './constants';

export default function App() {
  const [files, setFiles] = useState<CodeFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<CodeFile | null>(null);
  const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(SUPPORTED_LANGUAGES[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isReviewing, setIsReviewing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleZipUpload = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    setFiles([]);
    setSelectedFile(null);
    setReviewResult(null);
    try {
      const codeFiles = await readZipFile(file);
      if (codeFiles.length === 0) {
        setError("No valid code files found in the ZIP archive.");
      } else {
        setFiles(codeFiles);
        setSelectedFile(codeFiles[0]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleFileSelect = useCallback((file: CodeFile) => {
    setSelectedFile(file);
    setReviewResult(null);
    setError(null);
  }, []);

  const handleReview = useCallback(async () => {
    if (!selectedFile) {
      setError("Please select a file to review.");
      return;
    }
    setIsReviewing(true);
    setError(null);
    setReviewResult(null);
    try {
      const result = await reviewCode(selectedFile.content, selectedLanguage);
      setReviewResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred during review.");
    } finally {
      setIsReviewing(false);
    }
  }, [selectedFile, selectedLanguage]);

  return (
    <div className="h-screen w-screen bg-slate-900 text-gray-300 flex flex-col font-sans">
      <header className="flex items-center justify-between p-3 border-b border-slate-700 bg-slate-850/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <LogoIcon className="h-8 w-8 text-cyan-400" />
          <h1 className="text-xl font-bold text-gray-100">Gemini Code Reviewer</h1>
        </div>
      </header>
      <main className="flex-grow grid grid-cols-1 md:grid-cols-12 gap-4 p-4 min-h-0">
        <aside className="col-span-1 md:col-span-3 min-h-0">
          <FileExplorer
            files={files}
            selectedFile={selectedFile}
            onFileSelect={handleFileSelect}
            onZipUpload={handleZipUpload}
            isLoading={isLoading}
          />
        </aside>
        <section className="col-span-1 md:col-span-9 flex flex-col gap-4 min-h-0">
          <CodeComparison
            originalCode={selectedFile?.content ?? ""}
            fixedCode={reviewResult?.fixedCode ?? ""}
          />
          <ControlPanel
            feedback={reviewResult?.feedback}
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
            onReview={handleReview}
            isReviewing={isReviewing}
            hasFile={!!selectedFile}
            error={error}
          />
        </section>
      </main>
      {(isLoading || isReviewing) && <Loader isReviewing={isReviewing} />}
    </div>
  );
}
