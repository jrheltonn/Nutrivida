import 'reflect-metadata';

import { describe, it, expect } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

import { CreateDietaDto } from '../src/dieta/dto/create-dieta.dto.js';
import { CreateDiaDietaDto } from '../src/dieta/dto/create-diadieta.dto.js';
import { CreateRefeicaoDto } from '../src/dieta/dto/create-refeicao.dto.js';
import { CreateUnidadeRefeicaoDto } from '../src/dieta/dto/create-unidaderefeicao.dto.js';
import { CreateSubstitutoRefeicaoDto } from '../src/dieta/dto/create-substituto-refeicao.dto.js';
import { UpdateDietaDto } from '../src/dieta/dto/update-dieta.dto.js';

import { TIPO_REFEICAO } from '../src/dieta/entities/tipo_refeicao.entity.js';

// Retorna os nomes dos campos que apresentaram erros.
async function camposInvalidos(dto: object): Promise<string[]> {
    const erros = await validate(dto);
    return erros.map(erro => erro.property);
}

// Dados novos a cada chamada, sem compartilhar alterações entre testes.
function dadosUnidade() {
    return {
        alimento_id: 10,
        quantidade: 150,
        unidade: 'g',
    };
}

function dadosRefeicao() {
    return {
        tipo: TIPO_REFEICAO.ALMOCO,
        horario: '12:30',
        itens: [dadosUnidade()],
    };
}

function dadosDia() {
    return {
        dia_da_semana: 1,
        refeicoes: [dadosRefeicao()],
    };
}

function dadosDieta() {
    return {
        nome: 'Plano semanal',
        dias: [dadosDia()],
    };
}

describe('CreateDietaDto', () => {
    it('deve aceitar uma dieta com dados válidos', async () => {
        const dto = plainToInstance(CreateDietaDto, dadosDieta());

        expect(await validate(dto)).toEqual([]);
    });

    it.each(['', 'a'.repeat(65), 123])(
        'deve rejeitar nome inválido: %s',
        async nome => {
            const dto = plainToInstance(CreateDietaDto, {
                ...dadosDieta(),
                nome,
            });

            expect(await camposInvalidos(dto)).toContain('nome');
        },
    );

    it('deve aceitar nome com 64 caracteres', async () => {
        const dto = plainToInstance(CreateDietaDto, {
            ...dadosDieta(),
            nome: 'a'.repeat(64),
        });

        expect(await validate(dto)).toEqual([]);
    });

    it('deve rejeitar mais de sete dias', async () => {
        const dto = plainToInstance(CreateDietaDto, {
            ...dadosDieta(),
            dias: Array.from(
                { length: 8 },
                (_, indice) => ({
                    ...dadosDia(),
                    dia_da_semana: (indice % 7) + 1,
                }),
            ),
        });

        expect(await camposInvalidos(dto)).toContain('dias');
    });

    // Requisito ainda não atendido pelo DTO enviado.
    it('deve rejeitar uma dieta sem dias', async () => {
        const dto = plainToInstance(CreateDietaDto, {
            nome: 'Plano vazio',
            dias: [],
        });

        expect(await camposInvalidos(dto)).toContain('dias');
    });

    // Revela a ausência de validação recursiva em CreateDietaDto.
    it('deve rejeitar um dia inválido dentro da dieta', async () => {
        const dto = plainToInstance(CreateDietaDto, {
            ...dadosDieta(),
            dias: [
                {
                    ...dadosDia(),
                    dia_da_semana: 8,
                },
            ],
        });

        expect(await camposInvalidos(dto)).toContain('dias');
    });
});

describe('CreateDiaDietaDto', () => {
    it.each([1, 7])(
        'deve aceitar o dia da semana %s',
        async dia_da_semana => {
            const dto = plainToInstance(CreateDiaDietaDto, {
                ...dadosDia(),
                dia_da_semana,
            });

            expect(await validate(dto)).toEqual([]);
        },
    );

    it.each([0, 8, 1.5, '1'])(
        'deve rejeitar dia da semana inválido: %s',
        async dia_da_semana => {
            const dto = plainToInstance(CreateDiaDietaDto, {
                ...dadosDia(),
                dia_da_semana,
            });

            expect(await camposInvalidos(dto)).toContain('dia_da_semana');
        },
    );

    it('deve validar o tipo das refeições internas', async () => {
        const dto = plainToInstance(CreateDiaDietaDto, {
            ...dadosDia(),
            refeicoes: [
                {
                    ...dadosRefeicao(),
                    tipo: 'tipo_inexistente',
                },
            ],
        });

        expect(await camposInvalidos(dto)).toContain('refeicoes');
    });
});

describe('CreateRefeicaoDto', () => {
    it.each(Object.values(TIPO_REFEICAO))(
        'deve aceitar o tipo de refeição %s',
        async tipo => {
            const dto = plainToInstance(CreateRefeicaoDto, {
                ...dadosRefeicao(),
                tipo,
            });

            expect(await validate(dto)).toEqual([]);
        },
    );

    it('deve rejeitar tipo de refeição desconhecido', async () => {
        const dto = plainToInstance(CreateRefeicaoDto, {
            ...dadosRefeicao(),
            tipo: 'tipo_inexistente',
        });

        expect(await camposInvalidos(dto)).toContain('tipo');
    });

    it.each(['00:00', '23:59'])(
        'deve aceitar o horário %s',
        async horario => {
            const dto = plainToInstance(CreateRefeicaoDto, {
                ...dadosRefeicao(),
                horario,
            });

            expect(await validate(dto)).toEqual([]);
        },
    );

    it.each(['24:00', '12:60', '8:30', 'abc'])(
        'deve rejeitar o horário inválido %s',
        async horario => {
            const dto = plainToInstance(CreateRefeicaoDto, {
                ...dadosRefeicao(),
                horario,
            });

            expect(await camposInvalidos(dto)).toContain('horario');
        },
    );

    it('deve aceitar a ausência de horário, pois ele é opcional', async () => {
        const dados = dadosRefeicao();
        const { horario, ...semHorario } = dados;

        const dto = plainToInstance(CreateRefeicaoDto, semHorario);

        expect(await validate(dto)).toEqual([]);
    });

    // Revela a ausência de validação recursiva em CreateRefeicaoDto.
    it('deve rejeitar um item interno com quantidade zero', async () => {
        const dto = plainToInstance(CreateRefeicaoDto, {
            ...dadosRefeicao(),
            itens: [
                {
                    ...dadosUnidade(),
                    quantidade: 0,
                },
            ],
        });

        expect(await camposInvalidos(dto)).toContain('itens');
    });
});

describe('CreateUnidadeRefeicaoDto', () => {
    it.each([0.5, 150])(
        'deve aceitar quantidade positiva %s',
        async quantidade => {
            const dto = plainToInstance(CreateUnidadeRefeicaoDto, {
                ...dadosUnidade(),
                quantidade,
            });

            expect(await validate(dto)).toEqual([]);
        },
    );

    it.each([0, -10, '150'])(
        'deve rejeitar quantidade inválida: %s',
        async quantidade => {
            const dto = plainToInstance(CreateUnidadeRefeicaoDto, {
                ...dadosUnidade(),
                quantidade,
            });

            expect(await camposInvalidos(dto)).toContain('quantidade');
        },
    );

    it.each([0, -1, 1.5, '10'])(
        'deve rejeitar identificador de alimento inválido: %s',
        async alimento_id => {
            const dto = plainToInstance(CreateUnidadeRefeicaoDto, {
                ...dadosUnidade(),
                alimento_id,
            });

            expect(await camposInvalidos(dto)).toContain('alimento_id');
        },
    );

    it('deve aceitar substitutos válidos', async () => {
        const dto = plainToInstance(CreateUnidadeRefeicaoDto, {
            ...dadosUnidade(),
            substitutos: [
                { alimentoId: 20, quantidade: 75.5 },
            ],
        });

        expect(await validate(dto)).toEqual([]);
    });

    it('deve rejeitar quantidade zero em um substituto interno', async () => {
        const dto = plainToInstance(CreateUnidadeRefeicaoDto, {
            ...dadosUnidade(),
            substitutos: [
                { alimentoId: 20, quantidade: 0 },
            ],
        });

        expect(await camposInvalidos(dto)).toContain('substitutos');
    });
});

describe('CreateSubstitutoRefeicaoDto', () => {
    it('deve aceitar alimento e quantidade válidos', async () => {
        const dto = plainToInstance(CreateSubstitutoRefeicaoDto, {
            alimentoId: 20,
            quantidade: 75.5,
        });

        expect(await validate(dto)).toEqual([]);
    });

    it.each([0, -1, 1.5])(
        'deve rejeitar identificador de alimento inválido: %s',
        async alimentoId => {
            const dto = plainToInstance(CreateSubstitutoRefeicaoDto, {
                alimentoId,
                quantidade: 100,
            });

            expect(await camposInvalidos(dto)).toContain('alimentoId');
        },
    );

    it.each([0, -10, '100'])(
        'deve rejeitar quantidade inválida: %s',
        async quantidade => {
            const dto = plainToInstance(CreateSubstitutoRefeicaoDto, {
                alimentoId: 20,
                quantidade,
            });

            expect(await camposInvalidos(dto)).toContain('quantidade');
        },
    );
});

describe('UpdateDietaDto', () => {
    // Estes cenários revelam os problemas atuais dos decorators.
    it.each([
        {},
        { nome: 'Novo nome' },
        { descricao: 'Nova descrição' },
        { nome: 'Novo nome', descricao: 'Nova descrição' },
    ])(
        'deve aceitar uma atualização parcial válida: %j',
        async dados => {
            const dto = plainToInstance(UpdateDietaDto, dados);

            expect(await validate(dto)).toEqual([]);
        },
    );

    it('deve rejeitar nome vazio', async () => {
        const dto = plainToInstance(UpdateDietaDto, {
            nome: '',
            descricao: 'Descrição válida',
        });

        expect(await camposInvalidos(dto)).toContain('nome');
    });

    it('deve rejeitar nome com mais de 64 caracteres', async () => {
        const dto = plainToInstance(UpdateDietaDto, {
            nome: 'a'.repeat(65),
            descricao: 'Descrição válida',
        });

        expect(await camposInvalidos(dto)).toContain('nome');
    });
});