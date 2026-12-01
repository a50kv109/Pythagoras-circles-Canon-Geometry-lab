export type PassportFormat = 'TGP_1_0' | 'TPE_1_1';
export type TriangleStatus = 'UNIQUE' | 'MULTIPLE' | 'INSUFFICIENT_DATA' | 'NO_SOLUTION' | 'INVALID_INPUT' | 'UNKNOWN';

export interface PassportDiagnostics {
  format: PassportFormat | null;
  status: TriangleStatus;
  supported: boolean;
  digestValid: boolean | null;
  tgpDigestValid?: boolean | null;
  tpeDigestValid?: boolean | null;
  mathematicalValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface ImportedTriangle {
  source: 'TGP 1.0' | 'TPE 1.1';
  id: string;
  domain: string;
  exactness: string;
  A: number;
  B: number;
  C: number;
  r?: number;
  S?: number;
  P?: number;
  p?: number;
  exactValues?: Record<string, string>;
  runtimeA: number;
  runtimeB: number;
}

export interface PassportImportResult {
  diagnostics: PassportDiagnostics;
  triangle?: ImportedTriangle;
  original: unknown;
}
