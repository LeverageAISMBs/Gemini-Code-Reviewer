
export interface CodeFile {
  path: string;
  content: string;
}

export interface ReviewResult {
  feedback: string;
  fixedCode: string;
}
