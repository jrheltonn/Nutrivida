//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import React, {
  useState,
  forwardRef,
  useImperativeHandle,
  useEffect,
  useRef,
  useCallback,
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
import { ModalCombinacoes, type MapaAlimentos } from "./ModalCombinacoes";
import { salvarDieta as enviarDietaParaApi } from "@/services/dietas";
import { router } from "expo-router";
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
// Nome dado ao que foi colocado no localStorage
function chaveRascunho(pacienteId: string, modo: "novo" | "adaptar") {
  return `rascunho_plano_${pacienteId}_${modo}`;
}
function criarPlanoVazio(): ConfiguracaoDieta {
  return {
    paciente_id: 1,
    configuracoes: [],
  };
}

function carregarRascunho(
  pacienteId: string,
  modo: "novo" | "adaptar",
): ConfiguracaoDieta {
  const planoVazio = criarPlanoVazio();

  if (typeof window === "undefined") {
    return planoVazio;
  }

  try {
    const chave = chaveRascunho(pacienteId, modo);
    // Procura o rascunho armazenado
    const rascunhoSalvo = localStorage.getItem(chave);
    // Se não existir, retorna um plano vazio
    if (!rascunhoSalvo) return planoVazio;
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
type MealBankProps = {
  onTotalDiario: (total: infoPlano) => void;
  pacienteId?: string;
  nomePaciente?: string;
  modo?: "novo" | "adaptar";
};

export const MealBank = forwardRef<MealBankRef, MealBankProps>(
  ({ onTotalDiario, pacienteId, nomePaciente, modo = "novo" }, ref) => {
    //Alimento que vou substituir
    const [alimentoSelecionado, setAlimentoSelecionado] =
      useState<Alimentoref | null>(null);
    //Refeição em que o alimento em que vou substituir está
    const [refeicaoSubstituicao, setRefeicaoSubstituicao] =
      useState<TipoRefeicao | null>(null);
    //Botão de selecionar refeição
    const [refeicaoAtiva, setRefeicaoAtiva] = useState<TipoRefeicao | null>(
      null,
    );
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
    const [substituir, setSubstituir] = useState({
      visible: false,
      message: "",
    });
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
          gordura:
            total.gordura + (alimento.gordura * alimento.quantidade) / 100,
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
    const [planoSemanal, setPlanoSemanal] = useState<ConfiguracaoDieta>(() => {
      if (!pacienteId) return criarPlanoVazio();
      return carregarRascunho(pacienteId, modo);
    });
    const [planoCarregado, setPlanoCarregado] = useState(modo === "novo");

    const carregarPlanoAnterior = useCallback(
      (configuracoes: PlanoSemanal[]) => {
        if (modo === "adaptar") {
          setPlanoSemanal((atual) => {
            // Identifica os dias já presentes no rascunho
            const diasOcupados = new Set(
              atual.configuracoes.flatMap((config) => config.dias),
            );

            // Importa somente os dias que ainda não estão presentes no rascunho
            const configuracoesRestantes = configuracoes
              .map((config) => ({
                ...config,
                dias: config.dias.filter((dia) => !diasOcupados.has(dia)),
              }))
              .filter((config) => config.dias.length > 0);
            return {
              ...atual,
              configuracoes: [
                ...atual.configuracoes,
                ...configuracoesRestantes,
              ],
            };
          });
        }
        setPlanoCarregado(true);
      },
      [modo],
    );

    // Aplica a dieta atual aos dias selecionados
    function aplicarAosDiasSelecionados() {
      if (!planoCarregado) {
        setErro({
          visible: true,
          message: "A dieta anterior ainda não foi carregada.",
        });
        return;
      }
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
          if (
            !Number.isFinite(alimento.quantidade) ||
            alimento.quantidade <= 0
          ) {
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
            quantidade: alimento.quantidade,
            substitutos: (
              substitutosPorAlimento[tipo]?.[alimento.id] ?? []
            ).map((substituto) => ({
              id: substituto.id,
              nome: substituto.nome,
              quantidade: substituto.quantidade,
            })),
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
    //Função para criar o JSON
    async function salvarDieta() {
      if (!planoCarregado) {
        setErro({
          visible: true,
          message: "A dieta anterior ainda não foi carregada.",
        });
        return;
      }
      //Se vc não salvou nenhuma configuração, então não transforma em JSON
      if (planoSemanal.configuracoes.length === 0) {
        setErro({
          visible: true,
          message: "Nenhuma dieta foi aplicada aos dias.",
        });
        return;
      }
      //Lista de dias da semana
      const todosDias: DiaDaSemana[] = [
        "Segunda",
        "Terça",
        "Quarta",
        "Quinta",
        "Sexta",
        "Sábado",
        "Domingo",
      ];
      // Verifica os dias que não estão na dieta
      const diasFaltantes = todosDias.filter(
        (dia) =>
          !planoSemanal.configuracoes.some((config) =>
            config.dias.includes(dia),
          ),
      );
      //Se tiver dia faltando, ele avisa e retorna
      if (diasFaltantes.length > 0) {
        setErro({
          visible: true,
          message: `Dias sem dieta cadastrada: ${diasFaltantes.join(", ")}`,
        });
        return;
      }
      const diasCadastrados = planoSemanal.configuracoes.flatMap(
        (config) => config.dias,
      );
      const diasDuplicados = [
        ...new Set(
          diasCadastrados.filter(
            (dia, indice) => diasCadastrados.indexOf(dia) !== indice,
          ),
        ),
      ];
      if (diasDuplicados.length > 0) {
        setErro({
          visible: true,
          message:
            `Existem dias com dietas duplicadas: ` +
            `${diasDuplicados.join(", ")}.`,
        });
        return;
      }
      if (!pacienteId) {
        setErro({
          visible: true,
          message: "Paciente não identificado. Retorne ao prontuário.",
        });
        return;
      }
      // Impede novas requisições enquanto uma está em andamento
      if (salvandoRef.current) return;

      salvandoRef.current = true;

      try {
        //Salva a dieta no banco de dados
        const resultado = await enviarDietaParaApi(
          planoSemanal,
          "Plano alimentar semanal",
          pacienteId,
          "POST",
        );

        console.log("Dieta salva:", resultado);
        // O banco confirmou o salvamento, logo podemos apagar o armazenamento local
        if (typeof window !== "undefined") {
          localStorage.removeItem(chaveRascunho(pacienteId, modo));
        }
        //Cria o pdf e baixa
        try {
          if (typeof window === "undefined") {
            throw new Error(
              "O download do PDF está disponível apenas na versão web.",
            );
          }

          const { baixarPdfPlanoAlimentar } =
            await import("@/services/pdfPlanoAlimentar");

          await baixarPdfPlanoAlimentar(planoSemanal, {
            pacienteNome: nomePaciente,
          });
          // Retorna ao prontuário
          router.back();
        } catch (erroPdf) {
          console.error("Erro ao gerar PDF:", erroPdf);

          setErro({
            visible: true,
            message:
              "A dieta foi salva no banco, mas não foi possível baixar o PDF.",
          });
          return;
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
      if (salvandoRef.current) return;

      if (!planoCarregado || planoSemanal.configuracoes.length === 0) {
        setErro({
          visible: true,
          message: "Nenhuma dieta disponível para gerar o PDF.",
        });
        return;
      }

      try {
        const { baixarPdfPlanoAlimentar } =
          await import("@/services/pdfPlanoAlimentar");

        await baixarPdfPlanoAlimentar(planoSemanal, {
          pacienteNome: nomePaciente,
        });
      } catch (error) {
        console.error("Erro ao gerar PDF:", error);

        setErro({
          visible: true,
          message: "Não foi possível gerar o PDF.",
        });
      }
    }
    useEffect(() => {
      if (typeof window === "undefined" || !pacienteId) return;

      const chave = chaveRascunho(pacienteId, modo);

      try {
        // Se não existem combinações, remove o rascunho.
        if (planoSemanal.configuracoes.length === 0) {
          localStorage.removeItem(chave);
          return;
        }

        // Caso contrário, salva automaticamente.
        localStorage.setItem(chave, JSON.stringify(planoSemanal));
      } catch (error) {
        console.error("Erro ao salvar rascunho:", error);
      }
    }, [planoSemanal, pacienteId, modo]);

    // função para carregar a combinação selecionada
    function carregarCombinacao(config: PlanoSemanal, catalogo: MapaAlimentos) {
      const nutrientes = (id: number) => {
        const info = catalogo.get(id);
        return {
          kcal: Number(info?.energia_kcal) || 0,
          proteina: Number(info?.proteina_g) || 0,
          carb: Number(info?.carboidratos_g) || 0,
          gordura: Number(info?.lipidios_g) || 0,
        };
      };
      console.log("COMBINAÇÃO SELECIONADA:", config);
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

        novosHorarios[tipoRefeicao] = refeicao.horario.slice(0, 5);

        novasRefeicoes[tipoRefeicao] = refeicao.alimentos.map((alimento) => ({
          id: alimento.id,
          nome: alimento.nome,
          ...nutrientes(alimento.id),
          quantidade: alimento.quantidade,
        }));

        novosSubstitutos[tipoRefeicao] = {};

        refeicao.alimentos.forEach((alimento) => {
          novosSubstitutos[tipoRefeicao]![alimento.id] =
            alimento.substitutos.map((substituto) => ({
              id: substituto.id,
              nome: substituto.nome,
              quantidade: substituto.quantidade,
              ...nutrientes(substituto.id),
            }));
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
              <MealSubtotal
                nutrientes={somaNutrientes(refeicoes.lanche_tarde)}
              />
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
              <MealSubtotal
                nutrientes={somaNutrientes(refeicoes.lanche_noite)}
              />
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
          pacienteId={pacienteId ?? ""}
          modo={modo}
          planoSemanal={planoSemanal}
          onCarregarPlanoAnterior={carregarPlanoAnterior}
          onSelecionarCombinacao={carregarCombinacao}
          onDesselecionarCombinacao={limparFormulario}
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
  },
);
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
