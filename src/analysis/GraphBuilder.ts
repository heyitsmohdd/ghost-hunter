import { ExportSignature, OrphanExport } from '../types';

export class GraphBuilder {
    buildOrphanList(
        exportMap: Map<string, ExportSignature>,
        importSet: Set<string>
    ): OrphanExport[] {
        const orphanExports: OrphanExport[] = [];

        for (const [exportKey, exportSignature] of exportMap.entries()) {
            if (!importSet.has(exportKey)) {
                orphanExports.push({
                    filePath: exportSignature.filePath,
                    exportName: exportSignature.exportName,
                    kind: exportSignature.kind,
                    lineNumber: exportSignature.lineNumber,
                });
            }
        }

        return orphanExports.sort((a, b) => {
            if (a.filePath !== b.filePath) {
                return a.filePath.localeCompare(b.filePath);
            }
            return a.lineNumber - b.lineNumber;
        });
    }
}
