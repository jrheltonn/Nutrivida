import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import type {
  ConfiguracaoDieta,
  PlanoSemanal,
  DiaDaSemana,
  TipoRefeicao,
} from "@/types/planoAlimentar";
import { fetchAutenticado } from "@/services/autenticacao";
import { buscarAlimentos } from "@/services/alimentos";
import { API_URL } from "@/config/api";

type Props = {
  pacienteId: string;
  modo: "novo" | "adaptar";
  planoSemanal?: ConfiguracaoDieta;

  onCarregarPlanoAnterior: (configuracoes: PlanoSemanal[]) => void;
  onSelecionarCombinacao: (
    config: PlanoSemanal,
    alimentos: MapaAlimentos,
  ) => void;
  onDesselecionarCombinacao: () => void;
};

// Formato retornado pelo DietaService.findAll() atual.
type ItemAPI = {
  alimento_id: number;
  quantidade: number;
  alimento?: {
    descricao: string;
    energia_kcal: number | null;
    proteina_g: number | null;
    carboidratos_g: number | null;
    lipidios_g: number | null;
  } | null;
  substitutos?: {
    alimento_id: number;
    quantidade: number;
    alimento?: {
      descricao: string;
      energia_kcal: number | null;
      proteina_g: number | null;
      carboidratos_g: number | null;
      lipidios_g: number | null;
    } | null;
  }[];
};

type RefeicaoAPI = {
  tipo: string;
  horario: string | null;
  itens?: ItemAPI[];
};

type DiaAPI = {
  dia_da_semana: number;
  refeicoes?: RefeicaoAPI[];
};

type DietaAPI = {
  id: string;
  nome?: string;
  dias?: DiaAPI[];
};
type AlimentoAPI = Awaited<ReturnType<typeof buscarAlimentos>>[number];

export type MapaAlimentos = Map<number, AlimentoAPI>;

const NUMERO_PARA_DIA: Record<number, DiaDaSemana> = {
  1: "Segunda",
  2: "Terça",
  3: "Quarta",
  4: "Quinta",
  5: "Sexta",
  6: "Sábado",
  7: "Domingo",
};

const TIPOS_API: Record<string, TipoRefeicao> = {
  cafe_da_manha: "cafe_da_manha",
  brunch: "brunch",
  almoco: "almoco",
  lanche_tarde: "lanche_tarde",
  lanche_da_tarde: "lanche_tarde",
  jantar: "jantar",
  lanche_noite: "lanche_noite",
  lanche_da_noite: "lanche_noite",
  ceia: "ceia",
};

async function getDietas(pacienteId: string): Promise<DietaAPI[]> {
  const resposta = await fetchAutenticado(
    `${API_URL}/dietas/paciente/${encodeURIComponent(pacienteId)}`,
  );
  if (!resposta.ok) {
    throw new Error(`Erro ao buscar dietas: HTTP ${resposta.status}`);
  }
  const dados: unknown = await resposta.json();
  if (!Array.isArray(dados)) {
    throw new Error(
      "Formato inesperado: a API deveria retornar uma lista de dietas.",
    );
  }
  return dados as DietaAPI[];
}

/** Converte os dias retornados pelo banco para PlanoSemanal, agrupando dias iguais. */
function converterDietas(
  dietas: DietaAPI[],
  mapaAlimentos: MapaAlimentos,
): PlanoSemanal[] {
  return dietas.flatMap((dieta) => {
    const grupos = new Map<string, PlanoSemanal>();
    for (const dia of dieta.dias ?? []) {
      const nomeDia = NUMERO_PARA_DIA[Number(dia.dia_da_semana)];
      if (!nomeDia) continue;

      const refeicoes: PlanoSemanal["refeicoes"] = {};
      for (const refeicao of dia.refeicoes ?? []) {
        const tipo = TIPOS_API[refeicao.tipo];
        if (!tipo) continue;
        refeicoes[tipo] = {
          horario: (refeicao.horario ?? "").slice(0, 5),
          alimentos: (refeicao.itens ?? []).map((item) => ({
            id: Number(item.alimento_id),
            // O findAll atual não devolve os nomes dos alimentos.
            nome:
              mapaAlimentos.get(Number(item.alimento_id))?.descricao ??
              `Alimento #${item.alimento_id}`,
            quantidade: Number(item.quantidade),
            kcal: Number(item.alimento?.energia_kcal ?? 0),
            proteina: Number(item.alimento?.proteina_g ?? 0),
            carb: Number(item.alimento?.carboidratos_g ?? 0),
            gordura: Number(item.alimento?.lipidios_g ?? 0),
            substitutos: (item.substitutos ?? []).map((substituto) => ({
              id: Number(substituto.alimento_id),
              nome:
                mapaAlimentos.get(Number(substituto.alimento_id))?.descricao ??
                `Alimento #${substituto.alimento_id}`,
              quantidade: Number(substituto.quantidade),
              kcal: Number(substituto.alimento?.energia_kcal ?? 0),
              proteina: Number(substituto.alimento?.proteina_g ?? 0),
              carb: Number(substituto.alimento?.carboidratos_g ?? 0),
              gordura: Number(substituto.alimento?.lipidios_g ?? 0),
            })),
          })),
        };
      }

      // Dias com mesmas refeições/quantidades/horários tornam-se um único card.
      const assinatura = JSON.stringify(
        Object.keys(refeicoes)
          .sort()
          .map((tipo) => [tipo, refeicoes[tipo as TipoRefeicao]]),
      );
      const grupo = grupos.get(assinatura);
      if (grupo) {
        grupo.dias.push(nomeDia);
      } else {
        grupos.set(assinatura, {
          id: `db-${dieta.id}-${grupos.size}`,
          dietaId: dieta.id,
          dias: [nomeDia],
          refeicoes,
        });
      }
    }
    return [...grupos.values()];
  });
}

export function ModalCombinacoes({
  pacienteId,
  modo,
  planoSemanal,
  onCarregarPlanoAnterior,
  onSelecionarCombinacao,
  onDesselecionarCombinacao,
}: Props) {
  const [mapaAlimentos, setMapaAlimentos] = useState<MapaAlimentos>(
    () => new Map(),
  );
  const [ativo, setAtivo] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let montado = true;
    async function carregarDados() {
      setCarregando(true);
      setErro(null);

      try {
        const [dietasEncontradas, alimentosEncontrados] = await Promise.all([
          modo === "adaptar" ? getDietas(pacienteId) : Promise.resolve([]),
          buscarAlimentos(),
        ]);
        if (!montado) return;
        const mapa = new Map<number, AlimentoAPI>();

        alimentosEncontrados.forEach((alimento) => {
          mapa.set(Number(alimento.id_alimento), alimento);
        });
        setMapaAlimentos(mapa);
        // Carrega somente a última dieta do paciente
        const ultimaDieta = dietasEncontradas[0];
        const configuracoesAnteriores =
          modo === "adaptar" && ultimaDieta
            ? converterDietas([ultimaDieta], mapa)
            : [];

        // Envia as combinações para o MealBank
        onCarregarPlanoAnterior(configuracoesAnteriores);
      } catch (falha) {
        if (!montado) return;
        console.error("Erro ao carregar dados:", falha);
        setErro(
          falha instanceof Error ? falha.message : "Erro ao carregar os dados.",
        );
      } finally {
        if (montado) {
          setCarregando(false);
        }
      }
    }
    if (pacienteId) {
      carregarDados();
    } else {
      setCarregando(false);
      setMapaAlimentos(new Map());
    }
    return () => {
      montado = false;
    };
  }, [pacienteId, modo, onCarregarPlanoAnterior]);

  const combinacoes = planoSemanal?.configuracoes ?? [];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Combinações da semana</Text>
      <Text style={styles.subtitulo}>
        Clique em uma combinação para carregar os alimentos
      </Text>
      {carregando && (
        <Text style={styles.subtitulo}>Carregando dietas salvas...</Text>
      )}
      {erro && (
        <Text style={styles.aviso}>
          Não foi possível carregar as dietas do banco: {erro}
        </Text>
      )}
      {!carregando && combinacoes.length === 0 && (
        <Text style={styles.subtitulo}>
          Nenhuma combinação encontrada para este paciente.
        </Text>
      )}
      {combinacoes.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listaCombinacoes}
        >
          {combinacoes.map((config) => (
            <Pressable
              key={config.id}
              disabled={carregando || erro !== null}
              style={[styles.card, ativo === config.id && styles.cardAtivo]}
              onPress={() => {
                if (ativo === config.id) {
                  setAtivo(null);
                  onDesselecionarCombinacao();
                } else {
                  setAtivo(config.id);
                  onSelecionarCombinacao(config, mapaAlimentos);
                }
              }}
            >
              <Text
                style={[
                  styles.textoDias,
                  ativo === config.id && styles.textoDiasAtivo,
                ]}
              >
                {config.dias.map((dia) => dia.slice(0, 3)).join(", ")}
              </Text>
              <Text style={styles.textoQuantidade}>
                {config.dias.length} {config.dias.length === 1 ? "dia" : "dias"}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 655,
    padding: 15,
    backgroundColor: "#f5f6f8",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E2E8F0",
  },
  titulo: { fontSize: 16, fontFamily: "Inter_700Bold", color: "#1E293B" },
  subtitulo: { fontSize: 12, color: "#64748B", marginTop: 4, marginBottom: 15 },
  aviso: { color: "#B45309", fontSize: 12, marginBottom: 10 },
  listaCombinacoes: { gap: 12, paddingRight: 12 },
  card: {
    minWidth: 140,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },
  textoDias: { fontSize: 14, fontFamily: "Inter_700Bold", color: "#1E293B" },
  textoQuantidade: { fontSize: 12, color: "#64748B", marginTop: 5 },
  cardAtivo: { backgroundColor: "#E0F6EE", borderColor: "#13AF7A" },
  textoDiasAtivo: { color: "#047857" },
});
