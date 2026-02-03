import { Project } from 'ts-morph';
import { OrphanExport } from '../types';
import { AnalysisError } from '../core/errors';
import { ExportMapper } from './ExportMapper';
import { ImportMapper } from './ImportMapper';
import { GraphBuilder } from './GraphBuilder';

export class Analyzer {
    constructor(private project: Project) { }

    analyze(): OrphanExport[] {
        try {
            const exportMapper = new ExportMapper(this.project);
            const exportMap = exportMapper.mapExports();

            const importMapper = new ImportMapper(this.project);
            const importSet = importMapper.mapImports();

            const graphBuilder = new GraphBuilder();
            const orphanExports = graphBuilder.buildOrphanList(exportMap, importSet);

            return orphanExports;
        } catch (error) {
            throw new AnalysisError(
                `Analysis failed: ${error instanceof Error ? error.message : String(error)}`
            );
        }
    }
}
