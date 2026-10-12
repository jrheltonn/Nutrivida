export interface FormulaStrategy {
    calcular(base: BaseCalculo): number;
}

export type Sexo = 'M' | 'F';
export type MetodoCalculo = 'HarrisBenedict' | 'MifflinStJeor';

export interface BaseCalculo {
    peso: number;
    altura: number;
    idade: number;
    sexo: Sexo;
}

export class HarrisBenedict implements FormulaStrategy {
    calcular(base: BaseCalculo): number {
        // Implementação da fórmula para calcular a Taxa Metabólica Basal (TMB)
        // Exemplo de cálculo usando a fórmula de Harris-Benedict
        if (base.sexo === "M") {
            return 88.362 + (13.397 * base.peso) + (4.799 * base.altura) - (5.677 * base.idade);
        } else {
            return 447.593 + (9.247 * base.peso) + (3.098 * base.altura) - (4.330 * base.idade);
        }
    }
}    

export class MifflinStJeor implements FormulaStrategy {
    calcular(base: BaseCalculo): number {
        // Implementação da fórmula para calcular a Taxa Metabólica Basal (TMB)
        // Exemplo de cálculo usando a fórmula de Mifflin-St Jeor
        const bruto = (10 * base.peso) + (6.25 * base.altura) - (5 * base.idade);
        if (base.sexo === "M") {
            return bruto + 5;
        } else {
            return bruto - 161;
        }
    }
}    

export const estrategias: Record<MetodoCalculo, FormulaStrategy> = {
    HarrisBenedict: new HarrisBenedict(),
    MifflinStJeor: new MifflinStJeor(),
};
