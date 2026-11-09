import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import type { ConfiguracaoDieta, PlanoSemanal } from "@/types/planoAlimentar";
import axios from "axios";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------

type Props = {
  pacienteId: string;
  onSelecionarCombinacao: (config: PlanoSemanal) => void;
  onDesselecionarCombinacao: () => void;
};

type Dieta = {
  id: string;
  pacienteId: string;
  planoSemanal: ConfiguracaoDieta;
};

const getDietas = async (pacienteId: string): Promise<Dieta[]> => {
  const resposta = await axios.get<Dieta[]>(
    `http://localhost:3000/dietas/paciente/${pacienteId}`
  );

  return resposta.data;
};



//--------------------------------------------------COMPONENTE QUE MOSTRA AS COMBINAÇÕES---------------------------------------------------------------------
export function ModalCombinacoes({ pacienteId, onSelecionarCombinacao, onDesselecionarCombinacao }: Props) {
  const [dietas, setDietas] = useState<Dieta[]>([]);
  const [ativo, setAtivo] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);


  useEffect(() => {

    const buscarDietas = async () => {
      try {
        setCarregando(true);

        const resultado = await getDietas(pacienteId);

        setDietas(resultado);

      } catch (erro) {
        console.error("Erro ao buscar dietas:", erro);
      } finally {
        setCarregando(false);
      }
    };

    buscarDietas();

  }, [pacienteId]);


  if (carregando) {
    return (
      <View style={styles.container}>
        <Text>Carregando combinações...</Text>
      </View>
    );
  }

  if (dietas.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={[styles.subtitulo, {fontSize: 16}]}>Nenhuma dieta encontrada para este paciente.</Text>
      </View>
    );
  }


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Combinações da semana</Text>
      <Text style={styles.subtitulo}>
        Clique em uma combinação para carregar os alimentos
      </Text>
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listaCombinacoes}
        >
          {dietas.flatMap((dieta) =>
            dieta.planoSemanal.configuracoes.map((config) => (
              <Pressable
                key={config.id}
                style={[styles.card, ativo === config.id && styles.cardAtivo]}
                onPress={() => {
                  if (ativo === config.id) {
                  setAtivo(null);
                  onDesselecionarCombinacao();
                  return;
                }

                setAtivo(config.id);

                onSelecionarCombinacao(config);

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
                  {config.dias.length} dias
                </Text>
              </Pressable>
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Utilizado no View que engloba tudo
  container: {
    width: 655,
    padding: 15,
    backgroundColor: "#f5f6f8",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E2E8F0",
  },
  //Utilizado no título do modal
  titulo: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
  },
  //Utilizado no subtitulo do modal
  subtitulo: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 15,
  },
  //Utilizado no ScrollView que engloba as combinações
  listaCombinacoes: {
    gap: 12,
    paddingRight: 12,
  },
  //Utilizado no card que engloba cada combinação
  card: {
    minWidth: 140,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },
  //Utilizado no texto que mostra os dias da semana
  textoDias: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
  },
  //Utilizado no texto que mostra a quantidade de dias
  textoQuantidade: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 5,
  },
  //Utilizado no card ativo, quando o usuário clica em uma combinação
  cardAtivo: {
    backgroundColor: "#E0F6EE",
    borderColor: "#13AF7A",
  },
  //Utilizado no texto dos dias da semana quando o card está ativo
  textoDiasAtivo: {
    color: "#047857",
  },
});
