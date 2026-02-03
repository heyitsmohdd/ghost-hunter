import defaultExport, {
    usedFunction,
    UsedInterface,
    UsedType,
    UsedClass,
    UsedEnum
} from './utils';

const user: UsedInterface = {
    id: '123',
    name: 'Test User'
};

const value: UsedType = 'hello';

const instance = new UsedClass('example');

const enumValue = UsedEnum.ONE;

export function main() {
    console.log(usedFunction());
    console.log(defaultExport());
    console.log(user, value, instance, enumValue);
}
