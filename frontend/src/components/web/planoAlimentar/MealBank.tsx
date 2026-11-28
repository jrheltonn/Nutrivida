//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import React, {
  useState,
  forwardRef,
  useImperativeHandle,
  useEffect,
  useRef,
} from "react";
import { SectionHeaderRF } from "./SectionHeaderRF";
import { MealHeader } from "./MealHeader";
import { MealList } from "./MealList";
import { MealSubtotal } from "./MealSubtotal";
import { SeletorSemana } from "./SeletorSemana";
import { FoodSubstituteModal } from "./substituicaoPop/FoodSubstituteModal";
import type {
  ConfiguracaoDieta,
  PlanoSemanal,
  DiaDaSemana,
} from "@/types/planoAlimentar";
import { Erro } from "./popUpDeErro/erro";
import { Escolha } from "./popUpDeErro/escolha";
import { ModalCombinacoes } from "./ModalCombinacoes";
import {
  atualizarDieta as atualizarDietaNaApi,
  salvarDieta as enviarDietaParaApi,
} from "@/services/dietas";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica o alimento puxado do banco de dados com seus respectivos valores nutricionais
type Alimentoref = {
  id: number;
  nome: string;
  kcal: number;
  proteina: number;
  carb: number;
  gordura: number;
};
type Substituto = Alimentoref & {
  quantidade: number;
};
//Qual refeição está ativa?
type TipoRefeicao =
  | "cafe_da_manha"
  | "brunch"
  | "almoco"
  | "lanche_tarde"
  | "jantar"
  | "lanche_noite"
  | "ceia";
// Alimento selecionado para uma refeição
type AlimentoSelecionado = Alimentoref & {
  quantidade: number;
};
//Passando a função de adicionar - informa que a refencia do mealBank vai mandar essa função
export type MealBankRef = {
  adicionarAlimento: (alimento: Alimentoref) => void;
  salvarPlanoAlimentar: () => Promise<void>;
  gerarPdfPlanoAlimentar: () => Promise<void>;
};
//Indica os valores de Kcal e de macronutrientes de acordo com os alimentos adicionado no plano alimentar
type infoPlano = {
  kcal: number;
  proteina: number;
  carb: number;
  gordura: number;
};
// Lista vazia com referência estável
const LISTA_VAZIA: Substituto[] = [];

const CHAVE_RASCUNHO = "rascunho_plano_alimentar";
type DietaSelecionada = {
  id?: string;
  configuracao: PlanoSemanal;
  configuracoes: PlanoSemanal[];
};

function carregarRascunho(pacienteId: string): ConfiguracaoDieta {
  const planoVazio: ConfiguracaoDieta = {
    paciente_id: 1,
    configuracoes: [],
  };
  // Evita acessar localStorage fora do navegador
  if (typeof window === "undefined") {
    return planoVazio;
  }
  try {
    // Procura o rascunho armazenado
    const rascunhoSalvo = localStorage.getItem(
      `${CHAVE_RASCUNHO}_${pacienteId}`,
    );
    // Se não existir, retorna um plano vazio
    if (!rascunhoSalvo) return planoVazio;
    // Converte a string em objeto
    const dados = JSON.parse(rascunhoSalvo);
    // Verifica se o formato básico está correto
    if (!Array.isArray(dados?.configuracoes)) {
      return planoVazio;
    }
    return dados as ConfiguracaoDieta;
  } catch (error) {
    console.error("Erro ao recuperar rascunho:", error);
    return planoVazio;
  }
}

//--------------------------------------------------COMPONENTE MEAL BANK COMPLETO---------------------------------------------------------------------
//o Foward ref permite que o MealBank receba uma referência enviada pelo componente pai.
export const MealBank = forwardRef<
  MealBankRef,
  {
    pacienteId: string;
    onTotalDiario: (total: infoPlano) => void;
  }
>(({ pacienteId, onTotalDiario }, ref) => {
  //Alimento que vou substituir
  const [alimentoSelecionado, setAlimentoSelecionado] =
    useState<Alimentoref | null>(null);
  //Refeição em que o alimento em que vou substituir está
  const [refeicaoSubstituicao, setRefeicaoSubstituicao] =
    useState<TipoRefeicao | null>(null);
  //Botão de selecionar refeição
  const [refeicaoAtiva, setRefeicaoAtiva] = useState<TipoRefeicao | null>(null);
  //Tipamos os objetos - chave é a refeição e o valor é uma lista o que vem em alimentoRef
  type Refeicoes = Record<TipoRefeicao, AlimentoSelecionado[]>;
  //Lista de alimentos de cada lista
  const [refeicoes, setRefeicoes] = useState<Refeicoes>({
    cafe_da_manha: [],
    brunch: [],
    almoco: [],
    lanche_tarde: [],
    jantar: [],
    lanche_noite: [],
    ceia: [],
  });
  const [versaoRefeicoes, setVersaoRefeicoes] = useState(0);
  const [dietaSelecionada, setDietaSelecionada] =
    useState<DietaSelecionada | null>(null);
  //Guarda os horarios de todos os alimentos
  const [horarios, setHorarios] = useState<Record<TipoRefeicao, string>>({
    cafe_da_manha: "",
    brunch: "",
    almoco: "",
    lanche_tarde: "",
    jantar: "",
    lanche_noite: "",
    ceia: "",
  });
  //Guarda os dias da semana selecionado pelo nutricionista
  const [diasAtivos, setDiasAtivos] = useState<DiaDaSemana[]>([]);
  //Mensagem de erro
  const [erro, setErro] = useState({ visible: false, message: "" });
  //Mensagem de Substituir
  const [substituir, setSubstituir] = useState({ visible: false, message: "" });
  const [acaoPendente, setAcaoPendente] = useState<(() => void) | null>(null);
  function adicionarAlimento(alimento: Alimentoref) {
    //Se não tem refeição selecionada, não faço nada
    if (refeicaoAtiva == null) return;
    //Some verifica se algum elemento da lista bate com o id do alimento que to tentando adicionar
    if (refeicoes[refeicaoAtiva].some((item) => item.id === alimento.id))
      return;
    setRefeicaoAtiva(null);
    setRefeicoes((atual) => ({
      //Mantem o estado atual de todas as refeições
      ...atual,
      //[chave para a lista]: [conserva o que já ta na lista e adiciona]
      [refeicaoAtiva]: [
        ...atual[refeicaoAtiva],
        { ...alimento, quantidade: 0 },
      ],
    }));
  }
  //Permite que o componente pai(PlanoAlimentar) acesse a função
  useImperativeHandle(ref, () => ({
    adicionarAlimento,
    salvarPlanoAlimentar: salvarDieta,
    gerarPdfPlanoAlimentar: gerarPdf,
  }));
  //Função de remover o alimento da refeição
  function removerAlimento(refeicao: TipoRefeicao, idAlimento: number) {
    setRefeicoes((atual) => ({
      //Mantem o estado atual
      ...atual,
      //[chave para a lista]: pega a lista e faz um filter nela pelo id
      [refeicao]: atual[refeicao].filter(
        (alimento) => alimento.id !== idAlimento,
      ),
    }));
    // Remove os substitutos associados ao alimento
    setSubstitutosPorAlimento((atual) => {
      // Copia os substitutos da refeição
      const substitutosRefeicao = { ...atual[refeicao] };

      // Exclui a lista de substitutos do alimento removido
      delete substitutosRefeicao[idAlimento];

      // Atualiza o estado preservando as outras refeições
      return {
        ...atual,
        [refeicao]: substitutosRefeicao,
      };
    });
  }
  //Função para somar os macronutrientes da refeição
  function somaNutrientes(alimentos: AlimentoSelecionado[]) {
    //Reduce percorre todos os alimentos e vai somando seus nutrientes
    return alimentos.reduce(
      (total, alimento) => ({
        kcal: total.kcal + (alimento.kcal * alimento.quantidade) / 100,
        proteina:
          total.proteina + (alimento.proteina * alimento.quantidade) / 100,
        carb: total.carb + (alimento.carb * alimento.quantidade) / 100,
        gordura: total.gordura + (alimento.gordura * alimento.quantidade) / 100,
      }),
      {
        kcal: 0,
        proteina: 0,
        carb: 0,
        gordura: 0,
      },
    );
  }
  // Soma os nutrientes de todas as refeições do dia
  //Object.values pega todas as listas e o flat junta em uma única lista para ser usado na função somarNutriente
  const totalDiario = somaNutrientes(Object.values(refeicoes).flat());
  useEffect(() => {
    onTotalDiario(totalDiario);
  }, [
    totalDiario.kcal,
    totalDiario.proteina,
    totalDiario.carb,
    totalDiario.gordura,
    onTotalDiario,
  ]);
  //Função de atualizar a quantidade do alimento para o subtotal
  function atualizarQuantidade(
    refeicao: TipoRefeicao,
    id: number,
    quantidade: number,
  ) {
    setRefeicoes((atual) => ({
      ...atual,
      [refeicao]: atual[refeicao].map((alimento) =>
        alimento.id === id ? { ...alimento, quantidade } : alimento,
      ),
    }));
  }
  //Lista de alimentos substitutos de cada alimento em cada refeição
  const [substitutosPorAlimento, setSubstitutosPorAlimento] = useState<
    Partial<Record<TipoRefeicao, Record<number, Substituto[]>>>
  >({});
  function abrirSubstitutos(alimento: Alimentoref, refeicao: TipoRefeicao) {
    // Lógica para abrir os substitutos do alimento(pop up)
    setAlimentoSelecionado(alimento);
    setRefeicaoSubstituicao(refeicao);
  }
  function fecharSubstitutos() {
    // Lógica para fechar os substitutos do alimento(pop up)
    setAlimentoSelecionado(null);
  }
  // Salva os substitutos de um alimento específico
  function salvarSubstitutos(lista: Substituto[]) {
    // Verifica se existe um alimento e uma refeição selecionados
    if (!alimentoSelecionado || !refeicaoSubstituicao) return;
    const idAlimento = alimentoSelecionado.id;
    const refeicao = refeicaoSubstituicao;
    setSubstitutosPorAlimento((atual) => ({
      // Mantém os substitutos das demais refeições
      ...atual,
      // Atualiza a refeição correspondente
      [refeicao]: {
        // Mantém os substitutos dos outros alimentos da refeição
        ...atual[refeicao],
        // Salva a nova lista do alimento selecionado
        [idAlimento]: lista,
      },
    }));
  }
  //ATUALIZANDO OS HORARIOS
  function atualizarHorario(refeicao: TipoRefeicao, horario: string) {
    setHorarios((atual) => ({
      ...atual,
      [refeicao]: horario,
    }));
  }
  //GUARDANDO AS COISAS DO JSON
  function limparFormulario() {
    // Limpa os alimentos de todas as refeições
    setRefeicoes({
      cafe_da_manha: [],
      brunch: [],
      almoco: [],
      lanche_tarde: [],
      jantar: [],
      lanche_noite: [],
      ceia: [],
    });

    // Limpa os horários
    setHorarios({
      cafe_da_manha: "",
      brunch: "",
      almoco: "",
      lanche_tarde: "",
      jantar: "",
      lanche_noite: "",
      ceia: "",
    });

    // Limpa os substitutos
    setSubstitutosPorAlimento({});

    // Desmarca os dias da semana
    setDiasAtivos([]);

    // Desativa a refeição selecionada
    setRefeicaoAtiva(null);

    // Fecha a seleção de substitutos
    setAlimentoSelecionado(null);
    setRefeicaoSubstituicao(null);
  }
  // Armazena todas as combinações de dietas
  const [planoSemanal, setPlanoSemanal] = useState<ConfiguracaoDieta>(() =>
    carregarRascunho(pacienteId),
  );

  // Aplica a dieta atual aos dias selecionados
  function aplicarAosDiasSelecionados() {
    //Se nenhum dia foi selecionado, ele não salva nada, só um aviso
    if (diasAtivos.length === 0) {
      setErro({
        visible: true,
        message: "Selecione pelo menos um dia da semana.",
      });
      return;
    }
    // Verifica se existe algum alimento na dieta
    const temAlimentos = Object.values(refeicoes).some(
      (alimentos) => alimentos.length > 0,
    );
    if (!temAlimentos) {
      setErro({
        visible: true,
        message: "Adicione alimentos antes de aplicar a dieta.",
      });
      return;
    }
    const quantidadeInvalida = (
      Object.entries(refeicoes) as [TipoRefeicao, AlimentoSelecionado[]][]
    ).some(([tipo, alimentos]) =>
      alimentos.some((alimento) => {
        // Verifica a quantidade do alimento principal
        if (!Number.isFinite(alimento.quantidade) || alimento.quantidade <= 0) {
          return true;
        }

        // Recupera os substitutos associados ao alimento
        const substitutos = substitutosPorAlimento[tipo]?.[alimento.id] ?? [];

        // Verifica a quantidade de cada substituto
        return substitutos.some(
          (substituto) =>
            !Number.isFinite(substituto.quantidade) ||
            substituto.quantidade <= 0,
        );
      }),
    );

    if (quantidadeInvalida) {
      setErro({
        visible: true,
        message:
          "Todos os alimentos e substitutos devem possuir quantidade maior que zero.",
      });
      return;
    }
    const horarioInvalido = (Object.keys(refeicoes) as TipoRefeicao[]).some(
      (tipo) => {
        if (refeicoes[tipo].length === 0) return false;

        const horario = horarios[tipo];

        // Horário vazio é permitido
        if (horario === "") return true;

        return !/^([01]\d|2[0-3]):[0-5]\d$/.test(horario);
      },
    );

    if (horarioInvalido) {
      setErro({
        visible: true,
        message: "Digite um horário válido no formato HH:mm.",
      });
      return;
    }

    // Organiza as refeições e seus alimentos
    const refeicoesPlano: PlanoSemanal["refeicoes"] = {};
    const tiposRefeicao = Object.keys(refeicoes) as TipoRefeicao[];
    tiposRefeicao.forEach((tipo) => {
      const alimentos = refeicoes[tipo];
      if (alimentos.length === 0) return;
      refeicoesPlano[tipo] = {
        horario: horarios[tipo],
        alimentos: alimentos.map((alimento) => ({
          id: alimento.id,
          nome: alimento.nome,
          kcal: alimento.kcal,
          proteina: alimento.proteina,
          carb: alimento.carb,
          gordura: alimento.gordura,
          quantidade: alimento.quantidade,
          substitutos: (substitutosPorAlimento[tipo]?.[alimento.id] ?? []).map(
            (substituto) => ({
              id: substituto.id,
              nome: substituto.nome,
              quantidade: substituto.quantidade,
              kcal: substituto.kcal,
              proteina: substituto.proteina,
              carb: substituto.carb,
              gordura: substituto.gordura,
            }),
          ),
        })),
      };
    });
    // Cria uma nova combinação de dieta
    const novaConfiguracao: PlanoSemanal = {
      id: `config-${Date.now()}`,
      dias: [...diasAtivos],
      refeicoes: refeicoesPlano,
    };
    // Verifica quais dias já possuem dietas
    const diasOcupados = diasAtivos.filter((dia) =>
      planoSemanal.configuracoes.some((config) => config.dias.includes(dia)),
    );

    // Código que efetivamente atualiza o plano
    const confirmarAplicacao = () => {
      setPlanoSemanal((atual) => {
        const configuracoesAtualizadas = atual.configuracoes
          .map((config) => ({
            ...config,
            dias: config.dias.filter(
              (dia) => !novaConfiguracao.dias.includes(dia),
            ),
          }))
          .filter((config) => config.dias.length > 0);

        return {
          ...atual,
          configuracoes: [...configuracoesAtualizadas, novaConfiguracao],
        };
      });
      setDietaSelecionada(null);
      // Prepara a interface para uma nova combinação
      limparFormulario();
    };
    // Se houver dias já cadastrados, pede confirmação
    if (diasOcupados.length > 0) {
      setAcaoPendente(() => confirmarAplicacao);
      setSubstituir({
        visible: true,
        message: `Os seguintes dias já possuem dieta cadastrada: ${diasOcupados.join(", ")}. Deseja substituí-la pela dieta atual?`,
      });
      return;
    }
    confirmarAplicacao();
  }
  const salvandoRef = useRef(false);
  function criarConfiguracaoAtual(dias: DiaDaSemana[]): PlanoSemanal {
    const refeicoesPlano: PlanoSemanal["refeicoes"] = {};
    (Object.keys(refeicoes) as TipoRefeicao[]).forEach((tipo) => {
      const alimentos = refeicoes[tipo];
      if (alimentos.length === 0) return;
      refeicoesPlano[tipo] = {
        horario: horarios[tipo].slice(0, 5),
        alimentos: alimentos.map((alimento) => ({
          id: alimento.id,
          nome: alimento.nome,
          kcal: alimento.kcal,
          proteina: alimento.proteina,
          carb: alimento.carb,
          gordura: alimento.gordura,
          quantidade: alimento.quantidade,
          substitutos: (substitutosPorAlimento[tipo]?.[alimento.id] ?? []).map(
            (substituto) => ({
              id: substituto.id,
              nome: substituto.nome,
              quantidade: substituto.quantidade,
              kcal: substituto.kcal,
              proteina: substituto.proteina,
              carb: substituto.carb,
              gordura: substituto.gordura,
            }),
          ),
        })),
      };
    });
    return {
      id: dietaSelecionada?.configuracao.id ?? `config-${Date.now()}`,
      dietaId: dietaSelecionada?.id,
      dias: [...dias],
      refeicoes: refeicoesPlano,
    };
  }

  function obterPlanoDaDietaSelecionada(): ConfiguracaoDieta | null {
    if (diasAtivos.length === 0 || !dietaSelecionada) return null;

    const novaConfiguracao = criarConfiguracaoAtual(diasAtivos);
    const diasSubstituidos = new Set([
      ...dietaSelecionada.configuracao.dias,
      ...diasAtivos,
    ]);
    const configuracoesBase =
      dietaSelecionada.configuracoes.length > 0
        ? dietaSelecionada.configuracoes
        : planoSemanal.configuracoes;
    const configuracoesAtualizadas = configuracoesBase
      .map((config) => ({
        ...config,
        dias: config.dias.filter((dia) => !diasSubstituidos.has(dia)),
      }))
      .filter((config) => config.dias.length > 0);

    if (Object.keys(novaConfiguracao.refeicoes).length > 0) {
      configuracoesAtualizadas.push(novaConfiguracao);
    }

    return {
      paciente_id: Number(pacienteId),
      configuracoes: configuracoesAtualizadas,
    };
  }

  function validarConfiguracao(configuracao: PlanoSemanal): string | null {
    if (configuracao.dias.length === 0) {
      return "Selecione pelo menos um dia da semana.";
    }
    if (Object.keys(configuracao.refeicoes).length === 0) {
      return "Adicione alimentos antes de salvar a dieta.";
    }

    for (const [tipo, refeicao] of Object.entries(configuracao.refeicoes)) {
      if (!refeicao) continue;
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(refeicao.horario)) {
        return "Informe um horário válido no formato HH:mm para cada refeição.";
      }
      if (
        refeicao.alimentos.some(
          (alimento) =>
            !Number.isFinite(alimento.quantidade) || alimento.quantidade <= 0,
        )
      ) {
        return "Todos os alimentos devem possuir quantidade maior que zero.";
      }
      const tipoRefeicao = tipo as TipoRefeicao;
      if (
        refeicao.alimentos.some((alimento) =>
          (
            substitutosPorAlimento[tipoRefeicao]?.[alimento.id] ?? []
          ).some(
            (substituto) =>
              !Number.isFinite(substituto.quantidade) ||
              substituto.quantidade <= 0,
          ),
        )
      ) {
        return "Todos os substitutos devem possuir quantidade maior que zero.";
      }
    }
    return null;
  }

  async function salvarDieta() {
    if (salvandoRef.current) return;

    let planoParaSalvar = planoSemanal;
    let configuracaoEditada: PlanoSemanal | null = null;
    if (dietaSelecionada) {
      configuracaoEditada = criarConfiguracaoAtual(diasAtivos);
      const erroFormulario = validarConfiguracao(configuracaoEditada);
      if (erroFormulario) {
        setErro({ visible: true, message: erroFormulario });
        return;
      }
      const planoSelecionado = obterPlanoDaDietaSelecionada();
      if (!planoSelecionado) {
        setErro({
          visible: true,
          message: "Selecione os dias da combinação antes de salvar.",
        });
        return;
      }
      planoParaSalvar = planoSelecionado;
    } else {
      planoParaSalvar = planoSemanal;
    }

    if (!dietaSelecionada?.id) {
      if (planoParaSalvar.configuracoes.length === 0) {
        setErro({
          visible: true,
          message: "Nenhuma dieta foi aplicada aos dias.",
        });
        return;
      }
      const todosDias: DiaDaSemana[] = [
        "Segunda",
        "Terça",
        "Quarta",
        "Quinta",
        "Sexta",
        "Sábado",
        "Domingo",
      ];
      const diasFaltantes = todosDias.filter(
        (dia) =>
          !planoParaSalvar.configuracoes.some((config) =>
            config.dias.includes(dia),
          ),
      );
      if (diasFaltantes.length > 0) {
        setErro({
          visible: true,
          message: `Dias sem dieta cadastrada: ${diasFaltantes.join(", ")}`,
        });
        return;
      }
    }

    salvandoRef.current = true;
    try {
      if (dietaSelecionada?.id && configuracaoEditada) {
        await atualizarDietaNaApi(
          dietaSelecionada.id,
          planoParaSalvar,
          "Plano alimentar semanal",
          pacienteId,
        );
        setDietaSelecionada({
          ...dietaSelecionada,
          configuracao: configuracaoEditada,
          configuracoes: planoParaSalvar.configuracoes,
        });
        setErro({
          visible: true,
          message: "Plano alimentar atualizado com sucesso!",
        });
      } else if (dietaSelecionada && configuracaoEditada) {
        await enviarDietaParaApi(
          planoParaSalvar,
          "Plano alimentar semanal",
          pacienteId,
        );
        setPlanoSemanal(planoParaSalvar);
        setDietaSelecionada({
          ...dietaSelecionada,
          configuracao: configuracaoEditada,
          configuracoes: planoParaSalvar.configuracoes,
        });
        setErro({
          visible: true,
          message: "Plano alimentar salvo com sucesso!",
        });
      } else {
        await enviarDietaParaApi(
          planoParaSalvar,
          "Plano alimentar semanal",
          pacienteId,
        );
        setErro({
          visible: true,
          message: "Plano alimentar salvo com sucesso!",
        });
      }
    } catch (error) {
      console.error("Erro ao salvar plano:", error);
      setErro({
        visible: true,
        message:
          error instanceof Error
            ? error.message
            : "Não foi possível salvar o plano alimentar.",
      });
    } finally {
      salvandoRef.current = false;
    }
  }

  async function gerarPdf() {
    const planoPdf = dietaSelecionada
      ? obterPlanoDaDietaSelecionada()
      : planoSemanal;
    if (!planoPdf || planoPdf.configuracoes.length === 0) {
      setErro({
        visible: true,
        message: "Nenhuma dieta disponível para gerar o PDF.",
      });
      return;
    }

    try {
      if (typeof window === "undefined") {
        throw new Error(
          "O download do PDF está disponível apenas na versão web.",
        );
      }
      const { baixarPdfPlanoAlimentar } =
        await import("@/services/pdfPlanoAlimentar");
      await baixarPdfPlanoAlimentar(planoPdf);
      setErro({
        visible: true,
        message: "PDF do plano alimentar gerado com sucesso!",
      });
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      setErro({
        visible: true,
        message:
          error instanceof Error
            ? error.message
            : "Não foi possível gerar o PDF do plano alimentar.",
      });
    }
  }
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      localStorage.setItem(
        `${CHAVE_RASCUNHO}_${pacienteId}`,
        JSON.stringify(planoSemanal),
      );
    } catch (error) {
      console.error("Erro ao salvar rascunho:", error);
    }
  }, [pacienteId, planoSemanal]);

  // função para carregar a combinação selecionada
  function carregarCombinacao(
    config: PlanoSemanal,
    configuracoesDieta: PlanoSemanal[],
  ) {
    console.log("COMBINAÇÃO SELECIONADA:", config);
    setDietaSelecionada({
      id: config.dietaId,
      configuracao: config,
      configuracoes: configuracoesDieta,
    });
    const novasRefeicoes: Refeicoes = {
      cafe_da_manha: [],
      brunch: [],
      almoco: [],
      lanche_tarde: [],
      jantar: [],
      lanche_noite: [],
      ceia: [],
    };

    const novosHorarios: Record<TipoRefeicao, string> = {
      cafe_da_manha: "",
      brunch: "",
      almoco: "",
      lanche_tarde: "",
      jantar: "",
      lanche_noite: "",
      ceia: "",
    };

    const novosSubstitutos: Partial<
      Record<TipoRefeicao, Record<number, Substituto[]>>
    > = {};

    Object.entries(config.refeicoes).forEach(([tipo, refeicao]) => {
      if (!refeicao) return;

      const tipoRefeicao = tipo as TipoRefeicao;

      novosHorarios[tipoRefeicao] = refeicao.horario;

      novasRefeicoes[tipoRefeicao] = refeicao.alimentos.map((alimento) => ({
        id: alimento.id,
        nome: alimento.nome,

        kcal: alimento.kcal ?? 0,
        proteina: alimento.proteina ?? 0,
        carb: alimento.carb ?? 0,
        gordura: alimento.gordura ?? 0,

        quantidade: alimento.quantidade,
      }));

      novosSubstitutos[tipoRefeicao] = {};

      refeicao.alimentos.forEach((alimento) => {
        novosSubstitutos[tipoRefeicao]![alimento.id] = alimento.substitutos.map(
          (substituto) => ({
            id: substituto.id,
            nome: substituto.nome,
            quantidade: substituto.quantidade,
            kcal: substituto.kcal ?? 0,
            proteina: substituto.proteina ?? 0,
            carb: substituto.carb ?? 0,
            gordura: substituto.gordura ?? 0,
          }),
        );
      });
    });

    setRefeicoes(novasRefeicoes);
    setVersaoRefeicoes((versao) => versao + 1);
    setHorarios(novosHorarios);
    setSubstitutosPorAlimento(novosSubstitutos);

    setRefeicaoAtiva(null);
    setAlimentoSelecionado(null);
    setRefeicaoSubstituicao(null);

    setDiasAtivos(config.dias);
  }

  return (
    <View style={styles.container}>
      <SectionHeaderRF />
      <SeletorSemana
        diasAtivos={diasAtivos}
        setDiasAtivos={setDiasAtivos}
        criaPlano={aplicarAosDiasSelecionados}
      />
      <View style={styles.mealsArea}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={true}
        >
          <View>
            <MealHeader
              nomeRef="Café da Manhã"
              imgPath={require("../../../../assets/images/flat-white.png")}
              ativo={refeicaoAtiva === "cafe_da_manha"}
              setAtivo={() =>
                setRefeicaoAtiva(
                  refeicaoAtiva === "cafe_da_manha" ? null : "cafe_da_manha",
                )
              }
              horario={horarios.cafe_da_manha}
              setHorario={(valor) => atualizarHorario("cafe_da_manha", valor)}
            />
            <MealList
              key={versaoRefeicoes}
              alimentos={refeicoes.cafe_da_manha}
              abrirSubstitutos={(alimento) =>
                abrirSubstitutos(alimento, "cafe_da_manha")
              }
              removerAlimento={(id) => removerAlimento("cafe_da_manha", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("cafe_da_manha", id, quantidade)
              }
              substitutos={substitutosPorAlimento.cafe_da_manha ?? {}}
            />
            <MealSubtotal
              nutrientes={somaNutrientes(refeicoes.cafe_da_manha)}
            />
          </View>
          <View>
            <MealHeader
              nomeRef="Brunch"
              imgPath={require("../../../../assets/images/brunch.png")}
              ativo={refeicaoAtiva === "brunch"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "brunch" ? null : "brunch")
              }
              horario={horarios.brunch}
              setHorario={(valor) => atualizarHorario("brunch", valor)}
            />
            <MealList
              key={versaoRefeicoes}
              alimentos={refeicoes.brunch}
              abrirSubstitutos={(alimento) =>
                abrirSubstitutos(alimento, "brunch")
              }
              removerAlimento={(id) => removerAlimento("brunch", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("brunch", id, quantidade)
              }
              substitutos={substitutosPorAlimento.brunch ?? {}}
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.brunch)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Almoço"
              imgPath={require("../../../../assets/images/chicken-biryani.png")}
              ativo={refeicaoAtiva === "almoco"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "almoco" ? null : "almoco")
              }
              horario={horarios.almoco}
              setHorario={(valor) => atualizarHorario("almoco", valor)}
            />
            <MealList
              key={versaoRefeicoes}
              alimentos={refeicoes.almoco}
              abrirSubstitutos={(alimento) =>
                abrirSubstitutos(alimento, "almoco")
              }
              removerAlimento={(id) => removerAlimento("almoco", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("almoco", id, quantidade)
              }
              substitutos={substitutosPorAlimento.almoco ?? {}}
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.almoco)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Lanche da tarde"
              imgPath={require("../../../../assets/images/lanche_tarde.png")}
              ativo={refeicaoAtiva === "lanche_tarde"}
              setAtivo={() =>
                setRefeicaoAtiva(
                  refeicaoAtiva === "lanche_tarde" ? null : "lanche_tarde",
                )
              }
              horario={horarios.lanche_tarde}
              setHorario={(valor) => atualizarHorario("lanche_tarde", valor)}
            />
            <MealList
              key={versaoRefeicoes}
              alimentos={refeicoes.lanche_tarde}
              abrirSubstitutos={(alimento) =>
                abrirSubstitutos(alimento, "lanche_tarde")
              }
              removerAlimento={(id) => removerAlimento("lanche_tarde", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("lanche_tarde", id, quantidade)
              }
              substitutos={substitutosPorAlimento.lanche_tarde ?? {}}
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.lanche_tarde)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Jantar"
              imgPath={require("../../../../assets/images/bread.png")}
              ativo={refeicaoAtiva === "jantar"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "jantar" ? null : "jantar")
              }
              horario={horarios.jantar}
              setHorario={(valor) => atualizarHorario("jantar", valor)}
            />
            <MealList
              key={versaoRefeicoes}
              alimentos={refeicoes.jantar}
              abrirSubstitutos={(alimento) =>
                abrirSubstitutos(alimento, "jantar")
              }
              removerAlimento={(id) => removerAlimento("jantar", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("jantar", id, quantidade)
              }
              substitutos={substitutosPorAlimento.jantar ?? {}}
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.jantar)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Lanche da Noite"
              imgPath={require("../../../../assets/images/red-soup.png")}
              ativo={refeicaoAtiva === "lanche_noite"}
              setAtivo={() =>
                setRefeicaoAtiva(
                  refeicaoAtiva === "lanche_noite" ? null : "lanche_noite",
                )
              }
              horario={horarios.lanche_noite}
              setHorario={(valor) => atualizarHorario("lanche_noite", valor)}
            />
            <MealList
              key={versaoRefeicoes}
              alimentos={refeicoes.lanche_noite}
              abrirSubstitutos={(alimento) =>
                abrirSubstitutos(alimento, "lanche_noite")
              }
              removerAlimento={(id) => removerAlimento("lanche_noite", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("lanche_noite", id, quantidade)
              }
              substitutos={substitutosPorAlimento.lanche_noite ?? {}}
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.lanche_noite)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Ceia"
              imgPath={require("../../../../assets/images/red-soup.png")}
              ativo={refeicaoAtiva === "ceia"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "ceia" ? null : "ceia")
              }
              horario={horarios.ceia}
              setHorario={(valor) => atualizarHorario("ceia", valor)}
            />
            <MealList
              key={versaoRefeicoes}
              alimentos={refeicoes.ceia}
              abrirSubstitutos={(alimento) =>
                abrirSubstitutos(alimento, "ceia")
              }
              removerAlimento={(id) => removerAlimento("ceia", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("ceia", id, quantidade)
              }
              substitutos={substitutosPorAlimento.ceia ?? {}}
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.ceia)} />
          </View>
        </ScrollView>
      </View>
      <ModalCombinacoes
        pacienteId={pacienteId}
        planoSemanal={planoSemanal}
        onSelecionarCombinacao={carregarCombinacao}
        onDesselecionarCombinacao={() => {
          setDietaSelecionada(null);
          limparFormulario();
        }}
      />
      <FoodSubstituteModal
        visible={alimentoSelecionado !== null}
        alimento={alimentoSelecionado}
        onClose={fecharSubstitutos}
        onSalvar={salvarSubstitutos}
        substitutosIniciais={
          alimentoSelecionado && refeicaoSubstituicao
            ? (substitutosPorAlimento[refeicaoSubstituicao]?.[
                alimentoSelecionado.id
              ] ?? LISTA_VAZIA)
            : LISTA_VAZIA
        }
      />
      <Erro
        visible={erro.visible}
        message={erro.message}
        onClose={() =>
          setErro({
            visible: false,
            message: "",
          })
        }
      />
      <Escolha
        visible={substituir.visible}
        message={substituir.message}
        onClose={() =>
          setSubstituir({
            visible: false,
            message: "",
          })
        }
        onConfirm={() => {
          acaoPendente?.();
          setSubstituir({
            visible: false,
            message: "",
          });
          setAcaoPendente(null);
        }}
      />
    </View>
  );
});
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Engloba todos os elementos presentes no meal bank
  container: {
    flex: 1,
    width: 655,
  },
  //Usado para distanciar os elementos dentro do scroll
  content: {
    gap: 20,
    paddingBottom: 10,
  },
  //Usado para determinar a área do scroll
  mealsArea: {
    height: 357,
    overflow: "hidden",
    marginTop: 12,
    marginBottom: 12,
  },
});
