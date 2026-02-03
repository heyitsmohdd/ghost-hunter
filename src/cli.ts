#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { ProjectLoader } from './core/ProjectLoader';
import { Analyzer } from './analysis/Analyzer';
import { Reporter } from './reporting/Reporter';
import { ProjectConfigError, AnalysisError } from './core/errors';

const program = new Command();

program
    .name('ghost-hunter')
    .description('Detect unused exports in TypeScript monorepos')
    .version('1.0.0')
    .option(
        '-p, --project <path>',
        'Path to tsconfig.json',
        './tsconfig.json'
    )
    .option(
        '-f, --format <type>',
        'Output format: pretty or json',
        'pretty'
    )
    .action(async (options: { project: string; format: string }) => {
        try {
            const project = ProjectLoader.load(options.project);

            const analyzer = new Analyzer(project);
            const orphanExports = analyzer.analyze();

            const totalFiles = project.getSourceFiles().length;
            const reporter = new Reporter();

            if (options.format === 'json') {
                reporter.generateJsonReport(orphanExports, totalFiles);
            } else {
                reporter.generateReport(orphanExports, totalFiles);
            }

            process.exit(orphanExports.length > 0 ? 1 : 0);
        } catch (error) {
            if (error instanceof ProjectConfigError) {
                console.error(chalk.red(`\n✗ Configuration Error: ${error.message}\n`));
                process.exit(2);
            } else if (error instanceof AnalysisError) {
                console.error(chalk.red(`\n✗ Analysis Error: ${error.message}\n`));
                process.exit(3);
            } else {
                console.error(
                    chalk.red(`\n✗ Unexpected Error: ${error instanceof Error ? error.message : String(error)}\n`)
                );
                process.exit(4);
            }
        }
    });

program.parse();
