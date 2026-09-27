export function IsCrn(target: any, propertyKey: string) {
    let value: string;

    const crnRegex = /^CRN-(1[01]|[1-9])\s\d{4,6}[PS]?$/;

    const getter = function() {
        return value;
    }

    const setter = function(newVal: string) {
        console.log("avaliando crn");
        if (!crnRegex.test(newVal)) {
                console.log("erro crn");
                throw new Error(`O CRN inserido não é válido.`);
            }

            value = newVal;
    }

    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true,
    })
}