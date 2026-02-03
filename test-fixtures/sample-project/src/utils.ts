export const usedFunction = () => {
    return 'I am used!';
};

export const unusedFunction = () => {
    return 'I am NOT used!';
};

export default function defaultExport() {
    return 'Default export that is used';
}

export interface UsedInterface {
    id: string;
    name: string;
}

export interface UnusedInterface {
    value: number;
}

export type UsedType = string | number;

export type UnusedType = boolean;

export class UsedClass {
    constructor(public name: string) { }
}

export class UnusedClass {
    constructor(public value: number) { }
}

export enum UsedEnum {
    ONE = 'one',
    TWO = 'two'
}

export enum UnusedEnum {
    RED = 'red',
    BLUE = 'blue'
}
