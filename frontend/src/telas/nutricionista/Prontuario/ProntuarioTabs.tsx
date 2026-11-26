import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  Pressable,
  TextInput,
  Alert,
} from "react-native";
import { styles } from "./ProntuarioTabs.styles";
import { HeaderProntuario } from "@/components/web/Prontuario/HeaderProntuario";
import { NavProntuario } from "@/components/web/Prontuario/NavProntuario";
import EvolucaoDoPeso from "@/components/web/Prontuario/EvolucaoDoPeso";
import DiarioDeDieta from "@/components/web/Prontuario/DiarioDeDieta";
import type { RegistroPeso } from "@/types/paciente";
import { useLocalSearchParams, router, useFocusEffect } from "expo-router";
import { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { DocContainer } from "@/components/web/Prontuario/docContainer";
import { PlanoAlimentarAcoes } from "@/components/web/Prontuario/PlanoAlimentarAcoes";
import { buscarDietasPaciente, type DietaPaciente } from "@/services/dietas";

const pesoMock: RegistroPeso[] = [
  { peso: 80, data: "2026-04-01" },
  { peso: 78, data: "2026-05-01" },
  { peso: 75, data: "2026-07-01" },
  { peso: 69.5, data: "2026-08-01" },
  { peso: 62.8, data: "2026-09-01" },
];

type Tab = "Diário e Evolução" | "Anotações Privadas" | "Documentos";

export function Prontuario() {
  const { width } = useWindowDimensions();
  const isCompact = width < 900;
  const [activeTab, setActiveTab] = useState<Tab>("Diário e Evolução");
  const [value, onChangeText] = useState("");

  const { nome, objetivo, idade, peso, uuidPaciente } = useLocalSearchParams<{
    nome: string;
    objetivo: string;
    idade: string;
    peso: string;
    uuidPaciente: string;
  }>();

  const [ultimoPlano, setUltimoPlano] = useState<DietaPaciente | null>(null);
  const [carregandoPlano, setCarregandoPlano] = useState(true);
  const [erroConsultaPlano, setErroConsultaPlano] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      async function carregarUltimoPlano() {
        setCarregandoPlano(true);
        setErroConsultaPlano(false);
        setUltimoPlano(null);
        if (!uuidPaciente) {
          setErroConsultaPlano(true);
          setCarregandoPlano(false);
          return;
        }
        try {
          const dietas = await buscarDietasPaciente(uuidPaciente);
          if (!ativo) return;
          // O back já retorna da mais recente
          setUltimoPlano(dietas[0] ?? null);
        } catch (error) {
          if (!ativo) return;
          console.error("Erro ao buscar dieta:", error);
          setErroConsultaPlano(true);
          setUltimoPlano(null);
        } finally {
          if (ativo) {
            setCarregandoPlano(false);
          }
        }
      }
      carregarUltimoPlano();
      return () => {
        ativo = false;
      };
    }, [uuidPaciente]),
  );

  function criarNovaDieta() {
    if (!uuidPaciente) {
      console.error("Paciente não identificado.");
      return;
    }
    router.push({
      pathname: "/nutricionista/planoAlimentar",
      params: {
        pacienteId:uuidPaciente,
        nome: nome ?? "",
        objetivo: objetivo ?? "",
        modo: "novo",
      },
    });
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardContent}
      showsVerticalScrollIndicator={false}
    >
      <HeaderProntuario
        nomePct={nome}
        idadePct={idade}
        idPct={uuidPaciente}
        objetivoPct={objetivo}
      />

      <NavProntuario activeTab={activeTab} onTabChange={setActiveTab} />

      <View>
        {activeTab === "Diário e Evolução" && (
          <View>
            <EvolucaoDoPeso pesos={pesoMock} />
            <DiarioDeDieta />
            <PlanoAlimentarAcoes
              possuiPlano={ultimoPlano !== null}
              carregando={carregandoPlano}
              erroConsulta={erroConsultaPlano}
              onCriarDieta={criarNovaDieta}
              onAdaptarPlano={() => {
                if (!ultimoPlano || !uuidPaciente) return;

                router.push({
                  pathname: "/nutricionista/planoAlimentar",
                  params: {
                    pacienteId: uuidPaciente,
                    nome: nome ?? "",
                    objetivo: objetivo ?? "",
                    modo: "adaptar",
                  },
                });
              }}
            />
          </View>
        )}

        {activeTab === "Anotações Privadas" && (
          <View style={styles.blocoAP}>
            <View style={{ flexDirection: "row", gap: 20 }}>
              <Ionicons name="lock-closed-outline" size={20} color="#333" />
              <Text style={styles.titleAP}>
                Anotações Privadas (Nutricionista)
              </Text>
            </View>

            <TextInput
              style={styles.inputAP}
              multiline
              onChangeText={(text) => onChangeText(text)}
              value={value}
            />

            <Pressable
              onPress={() => console.log("teste adicionar anotação")}
              style={styles.buttonAP}
            >
              <Text style={[styles.titleAP, { color: "#ffff" }]}>
                Adicionar
              </Text>
            </Pressable>
          </View>
        )}

        {activeTab === "Documentos" && (
          <View style={styles.blocoD}>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.titleD}>Documentos do Paciente</Text>
              <Text style={[styles.descriptionD, { marginLeft: "auto" }]}>
                3 arquivos
              </Text>
            </View>

            <Pressable
              style={styles.buttonD}
              onPress={() => console.log("teste upload pdf")}
            >
              <View style={{ flexDirection: "row", gap: 7 }}>
                <Text style={[styles.descriptionD, { color: "#ffffff" }]}>
                  Upload de PDF
                </Text>
                <Ionicons name="add" size={20} color="#ffffffff" />
              </View>
            </Pressable>

            <DocContainer
              nomeDoc={"Exame de Sangue - Jun 2024.pdf"}
              dataDoc={"14/06/2024"}
            />
            <DocContainer
              nomeDoc={"Avaliação Física - Mai 2024.pdf"}
              dataDoc={"22/05/2024"}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}
