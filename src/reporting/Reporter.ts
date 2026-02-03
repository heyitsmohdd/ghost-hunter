import chalk from 'chalk';
import { OrphanExport } from '../types';

export class Reporter {
    generateReport(orphanExports: OrphanExport[], totalFiles: number): void {
        if (orphanExports.length === 0) {
            console.log(chalk.green('\n✓ No unused exports found!'));
            console.log(chalk.gray(`Scanned ${totalFiles} files.`));
            return;
        }

        const groupedOrphans = this.groupByFile(orphanExports);
        const fileCount = Object.keys(groupedOrphans).length;

        console.log(
            chalk.yellow(`\n🔍 Found ${orphanExports.length} unused exports in ${fileCount} files:\n`)
        );

        for (const [filePath, exports] of Object.entries(groupedOrphans)) {
            console.log(chalk.red(filePath));
            for (const exp of exports) {
                const kindBadge = exp.kind === 'default' ? chalk.blue('[default]') : '';
                console.log(
                    `  ${chalk.yellow('⚠️')}  ${exp.exportName} ${kindBadge} ${chalk.gray(`(line ${exp.lineNumber})`)}`
                );
            }
            console.log('');
        }

        console.log(chalk.gray(`Total files scanned: ${totalFiles}`));
        console.log(chalk.gray(`Total unused exports: ${orphanExports.length}`));
    }

    generateJsonReport(orphanExports: OrphanExport[], totalFiles: number): void {
        const report = {
            totalFilesScanned: totalFiles,
            totalUnusedExports: orphanExports.length,
            unusedExports: orphanExports.map(exp => ({
                filePath: exp.filePath,
                exportName: exp.exportName,
                kind: exp.kind,
                lineNumber: exp.lineNumber,
            })),
        };

        console.log(JSON.stringify(report, null, 2));
    }

    private groupByFile(orphanExports: OrphanExport[]): Record<string, OrphanExport[]> {
        const grouped: Record<string, OrphanExport[]> = {};

        for (const orphan of orphanExports) {
            if (!grouped[orphan.filePath]) {
                grouped[orphan.filePath] = [];
            }
            grouped[orphan.filePath]?.push(orphan);
        }

        return grouped;
    }
}
