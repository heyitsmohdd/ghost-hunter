import { Project } from 'ts-morph';
import { existsSync } from 'fs';
import { resolve } from 'path';
import { ProjectConfigError } from './errors';

export class ProjectLoader {
    static load(tsConfigPath: string): Project {
        const absolutePath = resolve(tsConfigPath);

        if (!existsSync(absolutePath)) {
            throw new ProjectConfigError(
                `tsconfig.json not found at path: ${absolutePath}`
            );
        }

        try {
            const project = new Project({
                tsConfigFilePath: absolutePath,
                skipAddingFilesFromTsConfig: false,
            });

            const sourceFiles = project.getSourceFiles();
            if (sourceFiles.length === 0) {
                throw new ProjectConfigError(
                    'No source files found. Check your tsconfig.json include patterns.'
                );
            }

            return project;
        } catch (error) {
            if (error instanceof ProjectConfigError) {
                throw error;
            }
            throw new ProjectConfigError(
                `Failed to load TypeScript project: ${error instanceof Error ? error.message : String(error)}`
            );
        }
    }
}
