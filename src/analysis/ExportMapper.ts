import { Project, SyntaxKind, ExportDeclaration, ExportAssignment } from 'ts-morph';
import { ExportSignature } from '../types';

export class ExportMapper {
    private exportMap: Map<string, ExportSignature> = new Map();

    constructor(private project: Project) { }

    mapExports(): Map<string, ExportSignature> {
        const sourceFiles = this.project.getSourceFiles();

        for (const sourceFile of sourceFiles) {
            const filePath = sourceFile.getFilePath();

            const exportDeclarations = sourceFile.getExportDeclarations();
            for (const exportDecl of exportDeclarations) {
                this.processExportDeclaration(exportDecl, filePath);
            }

            const exportAssignments = sourceFile.getExportAssignments();
            for (const exportAssign of exportAssignments) {
                this.processExportAssignment(exportAssign, filePath);
            }

            const namedExports = sourceFile.getDescendantsOfKind(SyntaxKind.VariableStatement)
                .filter(stmt => stmt.hasExportKeyword());

            for (const namedExport of namedExports) {
                const declarations = namedExport.getDeclarations();
                for (const decl of declarations) {
                    const name = decl.getName();
                    const lineNumber = decl.getStartLineNumber();
                    this.addExport(filePath, name, 'named', lineNumber);
                }
            }

            const exportedFunctions = sourceFile.getFunctions()
                .filter(fn => fn.hasExportKeyword());

            for (const fn of exportedFunctions) {
                const name = fn.getName();
                if (name) {
                    const lineNumber = fn.getStartLineNumber();
                    this.addExport(filePath, name, 'named', lineNumber);
                }
            }

            const exportedClasses = sourceFile.getClasses()
                .filter(cls => cls.hasExportKeyword());

            for (const cls of exportedClasses) {
                const name = cls.getName();
                if (name) {
                    const lineNumber = cls.getStartLineNumber();
                    this.addExport(filePath, name, 'named', lineNumber);
                }
            }

            const exportedInterfaces = sourceFile.getInterfaces()
                .filter(iface => iface.hasExportKeyword());

            for (const iface of exportedInterfaces) {
                const name = iface.getName();
                const lineNumber = iface.getStartLineNumber();
                this.addExport(filePath, name, 'named', lineNumber);
            }

            const exportedTypeAliases = sourceFile.getTypeAliases()
                .filter(typeAlias => typeAlias.hasExportKeyword());

            for (const typeAlias of exportedTypeAliases) {
                const name = typeAlias.getName();
                const lineNumber = typeAlias.getStartLineNumber();
                this.addExport(filePath, name, 'named', lineNumber);
            }

            const exportedEnums = sourceFile.getEnums()
                .filter(enumDecl => enumDecl.hasExportKeyword());

            for (const enumDecl of exportedEnums) {
                const name = enumDecl.getName();
                const lineNumber = enumDecl.getStartLineNumber();
                this.addExport(filePath, name, 'named', lineNumber);
            }
        }

        return this.exportMap;
    }

    private processExportDeclaration(exportDecl: ExportDeclaration, filePath: string): void {
        const namedExports = exportDecl.getNamedExports();

        if (namedExports.length > 0) {
            for (const namedExport of namedExports) {
                const name = namedExport.getName();
                const lineNumber = namedExport.getStartLineNumber();
                this.addExport(filePath, name, 'named', lineNumber);
            }
        }

        if (exportDecl.isNamespaceExport()) {
            const lineNumber = exportDecl.getStartLineNumber();
            this.addExport(filePath, '*', 'namespace', lineNumber);
        }
    }

    private processExportAssignment(exportAssign: ExportAssignment, filePath: string): void {
        const lineNumber = exportAssign.getStartLineNumber();
        this.addExport(filePath, 'default', 'default', lineNumber);
    }

    private addExport(
        filePath: string,
        exportName: string,
        kind: 'named' | 'default' | 'namespace',
        lineNumber: number
    ): void {
        const key = `${filePath}::${exportName}`;
        this.exportMap.set(key, {
            filePath,
            exportName,
            kind,
            lineNumber,
        });
    }
}
