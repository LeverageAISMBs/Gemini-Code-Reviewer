
import type { CodeFile } from '../types';

declare const JSZip: any;

const isCodeFile = (path: string): boolean => {
  const codeExtensions = [
    '.py', '.js', '.ts', '.tsx', '.html', '.css', '.rs', '.go',
    '.jsx', '.json', '.md', '.toml', '.yaml', '.yml', '.env'
  ];
  return codeExtensions.some(ext => path.toLowerCase().endsWith(ext));
};

export const readZipFile = async (file: File): Promise<CodeFile[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (event) => {
      if (!event.target?.result) {
        return reject(new Error("Failed to read file."));
      }

      try {
        const zip = await JSZip.loadAsync(event.target.result);
        const codeFiles: CodeFile[] = [];

        const promises: Promise<void>[] = [];

        zip.forEach((relativePath: string, zipEntry: any) => {
          if (!zipEntry.dir && isCodeFile(zipEntry.name) && !zipEntry.name.startsWith('__MACOSX/')) {
            const promise = zipEntry.async('string').then((content: string) => {
              codeFiles.push({ path: zipEntry.name, content });
            });
            promises.push(promise);
          }
        });

        await Promise.all(promises);
        resolve(codeFiles.sort((a, b) => a.path.localeCompare(b.path)));
      } catch (error) {
        reject(new Error("Failed to process ZIP file. It might be corrupted or not a valid ZIP file."));
      }
    };

    reader.onerror = (error) => {
      reject(new Error("File reading error: " + error));
    };

    reader.readAsArrayBuffer(file);
  });
};
