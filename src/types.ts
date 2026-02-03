export type ExportKind = 'named' | 'default' | 'namespace';

export interface ExportSignature {
    filePath: string;
    exportName: string;
    kind: ExportKind;
    lineNumber: number;
}

export interface OrphanExport {
    filePath: string;
    exportName: string;
    kind: ExportKind;
    lineNumber: number;
}
