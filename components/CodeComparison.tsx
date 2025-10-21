
import React from 'react';

interface CodeComparisonProps {
  originalCode: string;
  fixedCode: string;
}

const CodeWindow: React.FC<{ title: string; code: string; isPlaceholder: boolean }> = ({ title, code, isPlaceholder }) => (
  <div className="bg-slate-850 rounded-lg flex flex-col w-full h-full shadow-inner overflow-hidden">
    <div className="py-2 px-4 bg-slate-800 border-b border-slate-700">
      <h3 className="text-sm font-semibold text-gray-200">{title}</h3>
    </div>
    <div className="p-4 overflow-auto flex-grow font-mono text-sm">
      {isPlaceholder ? (
        <div className="flex items-center justify-center h-full text-slate-500">
          {code}
        </div>
      ) : (
        <pre><code className="whitespace-pre-wrap">{code}</code></pre>
      )}
    </div>
  </div>
);

export const CodeComparison: React.FC<CodeComparisonProps> = ({ originalCode, fixedCode }) => {
  return (
    <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
      <CodeWindow 
        title="Original Code" 
        code={originalCode || "Select a file to view its content."}
        isPlaceholder={!originalCode}
      />
      <CodeWindow 
        title="Resilient Code Structure" 
        code={fixedCode || "Code rewritten by Gemini will appear here."}
        isPlaceholder={!fixedCode}
      />
    </div>
  );
};
