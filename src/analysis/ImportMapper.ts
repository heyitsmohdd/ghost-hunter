import { Project, SyntaxKind } from 'ts-morph';
import { resolve, dirname } from 'path';

export class ImportMapper {
    private importSet: Set<string> = new Set();

    constructor(private project: Project) { }

    mapImports(): Set<string> {
        const sourceFiles = this.project.getSourceFiles();

        for (const sourceFile of sourceFiles) {
            const importDeclarations = sourceFile.getImportDeclarations();

            for (const importDecl of importDeclarations) {
                const moduleSpecifier = importDecl.getModuleSpecifierValue();

                if (moduleSpecifier.startsWith('.')) {
                    const currentFilePath = sourceFile.getFilePath();
                    const resolvedPath = this.resolveRelativePath(currentFilePath, moduleSpecifier);

                    const defaultImport = importDecl.getDefaultImport();
                    if (defaultImport) {
                        this.importSet.add(`${resolvedPath}::default`);
                    }

                    const namespaceImport = importDecl.getNamespaceImport();
                    if (namespaceImport) {
                        this.importSet.add(`${resolvedPath}::*`);
                    }

                    const namedImports = importDecl.getNamedImports();
                    for (const namedImport of namedImports) {
                        const name = namedImport.getName();
                        this.importSet.add(`${resolvedPath}::${name}`);
                    }
                }
            }

            const dynamicImports = sourceFile.getDescendantsOfKind(SyntaxKind.CallExpression)
                .filter(call => call.getExpression().getText() === 'import');

            for (const dynamicImport of dynamicImports) {
                const args = dynamicImport.getArguments();
                if (args.length > 0) {
                    const arg = args[0];
                    if (arg) {
                        const moduleSpecifier = arg.getText().replace(/['"]/g, '');
                        if (moduleSpecifier.startsWith('.')) {
                            const currentFilePath = sourceFile.getFilePath();
                            const resolvedPath = this.resolveRelativePath(currentFilePath, moduleSpecifier);
                            this.importSet.add(`${resolvedPath}::*`);
                        }
                    }
                }
            }
        }

        return this.importSet;
    }

    private resolveRelativePath(currentFilePath: string, moduleSpecifier: string): string {
        const currentDir = dirname(currentFilePath);
        let resolvedPath = resolve(currentDir, moduleSpecifier);

        if (!resolvedPath.endsWith('.ts') && !resolvedPath.endsWith('.tsx')) {
            const tsPath = `${resolvedPath}.ts`;
            const tsxPath = `${resolvedPath}.tsx`;

            const sourceFile = this.project.getSourceFile(tsPath) || this.project.getSourceFile(tsxPath);
            if (sourceFile) {
                resolvedPath = sourceFile.getFilePath();
            } else {
                resolvedPath = tsPath;
            }
        }

        return resolvedPath;
    }
}
