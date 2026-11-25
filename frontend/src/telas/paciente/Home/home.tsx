import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "@/components/mobile/Navbarmob";
import { fonts } from "@/styles/fonts";
import ResumoDeHoje from "@/components/mobile/home/ResumoInfo";
import HidratacaoInfo from "@/components/mobile/home/HidratacaoInfo";
import EvolucaoInfo from "@/components/mobile/home/EvolucaoInfo";
import ConsultaInfo from "@/components/mobile/home/ConsultaInfo";
import { useAuth } from "@/context/AuthContext";
import { buscarConsumosDoDia, type TipoRefeicao } from "@/services/consumo";
import { useEffect, useState } from "react";

import type {
  Hidratacao,
  Plano,
  ProximaConsulta,
  Refeicao,
  RegistroPeso,
} from "@/types/paciente";
import { dataLocalISO } from "@/utils/data";
import { buscarMinhasMedicoes, buscarMinhasMetas } from "@/services/paciente";
import { buscarProximaConsulta } from "@/services/consulta";

const REFEICOES_RESUMO: { tipo: TipoRefeicao; titulo: string }[] = [
  { tipo: "cafe_da_manha", titulo: "Café da manhã" },
  { tipo: "almoco", titulo: "Almoço" },
  { tipo: "lanche", titulo: "Lanche" },
  { tipo: "jantar", titulo: "Jantar" },
];




const hidratacaoMock: Hidratacao = { hidratacao: 1.8 };
const pesoMock: RegistroPeso[] = [
  { peso: 80, data: "2026-04-01" },
  { peso: 78, data: "2026-05-01" },
  { peso: 70, data: "2026-06-01" },
  { peso: 75, data: "2026-07-01" },
  { peso: 69.5, data: "2026-08-01" },
  { peso: 62.8, data: "2026-09-01" },
];
const consultaMock: ProximaConsulta = {
  nomeNutri: "Mariana Alves",
  crn: "1234",
  horario: "14:30",
  dia: "18",
  mes: "Set.",
  ano: "2026",
  iconeNutri: "",
};

function numero(valor: number | string | null | undefined): number {
  const convertido = Number(valor ?? 0);
  return Number.isFinite(convertido) ? convertido : 0;
}

function resumirRefeicoes(
  consumos: Awaited<ReturnType<typeof buscarConsumosDoDia>>,
): Refeicao[] {
  const totais = new Map<TipoRefeicao, Refeicao>();

  for (const refeicao of REFEICOES_RESUMO) {
    totais.set(refeicao.tipo, {
      tipo: refeicao.titulo,
      carbo: 0,
      proteina: 0,
      gordura: 0,
      caloria: 0,
    });
  }

  for (const consumo of consumos) {
    const total = totais.get(consumo.tipo_refeicao);
    if (!total) continue;

    for (const item of consumo.item_consumido) {
      const quantidade = numero(item.quantidade_g) / 100;
      total.caloria += numero(item.alimento?.energia_kcal) * quantidade;
      total.proteina += numero(item.alimento?.proteina_g) * quantidade;
      total.carbo += numero(item.alimento?.carboidratos_g) * quantidade;
      total.gordura += numero(item.alimento?.lipidios_g) * quantidade;
    }
  }

  return REFEICOES_RESUMO.map(
    (refeicao) => totais.get(refeicao.tipo) ?? {
      tipo: refeicao.titulo,
      carbo: 0,
      proteina: 0,
      gordura: 0,
      caloria: 0,
    },
  ).map((refeicao) => ({
    ...refeicao,
    caloria: Math.round(refeicao.caloria),
  }));
}

export default function HomePaciente() {

  const [plano, setPlano] = useState<Plano>({
    carboMeta: 0,
    proteinaMeta: 0,
    gorduraMeta: 0,
    caloriaMeta: 0,
    hidratacaoMeta: 0,
  });

  const [pesos, setPesos] = useState<RegistroPeso[]>([]);
  const [consulta, setConsulta] = useState<ProximaConsulta | null>(null);
  const { usuario } = useAuth();
  const nomePaciente = usuario?.nome?.trim() || "Paciente";
  const [refeicoes, setRefeicoes] = useState<Refeicao[]>([]);
  const [carregandoRefeicoes, setCarregandoRefeicoes] = useState(true);
  const [erroRefeicoes, setErroRefeicoes] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;



    async function carregarPlano() {
      try {
        const metas = await buscarMinhasMetas();
        if (ativo) setPlano(metas);
      } catch (error) {
        console.error("Erro ao carregar metas:", error);
      }
    }

    async function carregarConsulta() {
    try {
      const dados = await buscarProximaConsulta();
      if (ativo) setConsulta(dados);
    } catch (error) {
      console.error("Erro ao carregar consulta:", error);
    }
  }

    async function carregarPesos() {
      try {
        const dados = await buscarMinhasMedicoes();
        if (ativo) setPesos(dados);
      } catch (error) {
        console.error("Erro ao carregar evolução:", error);
      }
    }

    async function carregarRefeicoes() {
      try {
        const consumos = await buscarConsumosDoDia(dataLocalISO());
        if (ativo) {
          setRefeicoes(resumirRefeicoes(consumos));
          setErroRefeicoes(null);
        }
      } catch (error) {
        if (ativo) {
          setErroRefeicoes(
            error instanceof Error ? error.message : "Erro ao carregar as refeições",
          );
        }
      } finally {
        if (ativo) {
          setCarregandoRefeicoes(false);
        }
      }
    }

    void Promise.all([
      carregarPlano(),
      carregarPesos(),
      carregarRefeicoes(),
      carregarConsulta,
    ]);

    return () => {
      ativo = false;
    };
  }, []);

  const [dataReferencia] = useState(() => new Date());
  const dataFormatada = dataReferencia.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
  });
  const diaSemana = new Date().toLocaleDateString("pt-BR", { weekday: "long", });
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.fotoId}>
            <Text style={[styles.title, { color: "#1b4332", fontSize: 23 }]}>
              {nomePaciente[0]}
            </Text>
          </View>

          <View style={{ flexDirection: "column" }}>
            <Text style={styles.title}> Olá, {nomePaciente}! </Text>
            <Text style={styles.description}> Que bom ter você por aqui! </Text>
          </View>

          <View style={{ flexDirection: "column", marginLeft: "auto" }}>
            <Text style={[styles.title, { fontSize: 14 }]}> Hoje </Text>
            <Text style={styles.description}>{dataFormatada} </Text>
            <Text style={styles.description}> {diaSemana} </Text>
          </View>
        </View>

        {carregandoRefeicoes && (
          <ActivityIndicator color="#2D6A4F" style={styles.loading} />
        )}
        {erroRefeicoes && <Text style={styles.erro}>{erroRefeicoes}</Text>}
        <ResumoDeHoje refeicao={refeicoes} plano={plano} />

        <HidratacaoInfo total={hidratacaoMock} meta={plano} />

        <View
          style={{
            flexDirection: "row",
            alignContent: "space-between",
            marginHorizontal: 10,
          }}
        >
          <EvolucaoInfo pesos={pesos} />
          <ConsultaInfo consulta={consulta} /> 
        </View>
      </ScrollView>

      <Navbar activeTab="Home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },

  title: {
    color: "#1b4332",
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: fonts.regular,
    textAlign: "left",
  },

  description: {
    color: "#686363",
    fontSize: 11,
    textAlign: "left",
  },

  loading: {
    marginVertical: 8,
  },

  erro: {
    marginHorizontal: 20,
    marginVertical: 8,
    color: "#B91C1C",
    fontSize: 12,
  },

  fotoId: {
    width: 43,
    height: 43,
    borderRadius: 26,
    backgroundColor: "#E0F5E3",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
});
