import { describe, expect, it } from 'vitest';
import { formataDataNascimentoParaBanco } from '../DTOs/cadastroPacienteDTO.js';

describe('formataDataNascimentoParaBanco', () => {
    it('converte DD/MM/AAAA para o formato DATE do banco', () => {
        expect(formataDataNascimentoParaBanco('28/03/2007')).toBe('2007-03-28');
    });

    it('rejeita datas inexistentes', () => {
        expect(() => formataDataNascimentoParaBanco('31/02/2007')).toThrow(
            'Data de nascimento inválida',
        );
    });
});
