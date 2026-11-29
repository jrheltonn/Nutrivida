import type {
  ConfiguracaoDieta,
  DiaDaSemana,
  TipoRefeicao,
} from "@/types/planoAlimentar";

const numeroDia: Record<DiaDaSemana, number> = {
  Segunda: 1,
  Terça: 2,
  Quarta: 3,
  Quinta: 4,
  Sexta: 5,
  Sábado: 6,
  Domingo: 7,
};

const tipoApi: Record<TipoRefeicao, string> = {
  cafe_da_manha: "cafe_da_manha",
  brunch: "brunch",
  almoco: "almoco",
  lanche_tarde: "lanche_da_tarde",
  jantar: "jantar",
  lanche_noite: "lanche_da_noite",
  ceia: "ceia",
};

export function converterPlanoParaApi(
  plano: ConfiguracaoDieta,
  nomeDieta: string,
) {
  const diasCadastrados = plano.configuracoes.flatMap((config) => config.dias);
  if (new Set(diasCadastrados).size !== diasCadastrados.length) {
    throw new Error("Não é possível salvar uma dieta com dias duplicados.");
  }
  const dias = plano.configuracoes.flatMap((config) =>
    config.dias.map((dia) => ({
      dia_da_semana: numeroDia[dia],

      refeicoes: (
        Object.entries(config.refeicoes) as [
          TipoRefeicao,
          (typeof config.refeicoes)[TipoRefeicao],
        ][]
      ).flatMap(([tipo, refeicao]) => {
        if (!refeicao) return [];

        return [
          {
            tipo: tipoApi[tipo],
            ...(refeicao.horario
              ? { horario: refeicao.horario.slice(0, 5) }
              : {}),
            itens: refeicao.alimentos.map((alimento) => ({
              alimento_id: alimento.id,
              quantidade: alimento.quantidade,
              unidade: "g",
              substitutos: alimento.substitutos.map((substituto) => ({
                alimentoId: substituto.id,
                quantidade: substituto.quantidade,
              })),
            })),
          },
        ];
      }),
    })),
  );

  return {
    nome: nomeDieta,
    dias,
  };
}
