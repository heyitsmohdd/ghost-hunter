export class ProjectConfigError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ProjectConfigError';
        Object.setPrototypeOf(this, ProjectConfigError.prototype);
    }
}

export class AnalysisError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'AnalysisError';
        Object.setPrototypeOf(this, AnalysisError.prototype);
    }
}

export class FileSystemError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'FileSystemError';
        Object.setPrototypeOf(this, FileSystemError.prototype);
    }
}
