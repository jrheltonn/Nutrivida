import {ValidatorConstraint, ValidatorConstraintInterface,
        ValidationArguments, registerDecorator
} from "class-validator";

const crnRegex = /^CRN-(1[01]|[1-9])\s\d{4,6}[PS]?$/;

@ValidatorConstraint({ name: 'IsCrn', async: false})
export class IsCrnConstraint implements ValidatorConstraintInterface {
    validate(value: string, args: ValidationArguments): boolean {
        return crnRegex.test(value);
    }

    defaultMessage(args: ValidationArguments): string {
        return 'O CRN digitado não segue o padrão estipulado'
    }
}

export function IsCrn() {
    return function (object: object, propertyName: string) {
        registerDecorator({
            target: object.constructor,
            propertyName,
            validator: IsCrnConstraint,
        });
    };
}
