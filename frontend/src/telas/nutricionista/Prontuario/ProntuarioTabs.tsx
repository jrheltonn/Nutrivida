import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
  Pressable,
  TextInput,
} from "react-native";
import { styles } from "./ProntuarioTabs.styles";
import { HeaderProntuario } from "@/components/web/Prontuario/HeaderProntuario";
import { NavProntuario } from "@/components/web/Prontuario/NavProntuario";
import EvolucaoDoPeso from "@/components/web/Prontuario/EvolucaoDoPeso";
import DiarioDeDieta from "@/components/web/Prontuario/DiarioDeDieta";
import type { RegistroPeso } from "@/types/paciente";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { DocContainer } from "@/components/web/Prontuario/docContainer";
import MetasNutricionais from "@/components/web/Prontuario/MetasNutricionais";
import GastosEnergeticos from "./GastosEnergeticos";
import { buscarMedicoesDoPaciente } from "@/services/paciente";

type Tab = "Diário e Evolução" | "Gastos Energéticos" | "Metas Nutricionais" | "Anotações Privadas" | "Documentos";

export function Prontuario() {
  const { width } = useWindowDimensions();
  const isCompact = width < 900;
  const [activeTab, setActiveTab] = useState<Tab>("Diário e Evolução");
  const [value, onChangeText] = useState("");
  const [pesos, setPesos] = useState<RegistroPeso[]>([]);

  const { nome, objetivo, idade, peso, id } = useLocalSearchParams<{
    nome: string;
    objetivo: string;
    idade: string;
    peso: string;
    id: string;
  }>();

  useEffect(() => {
    if (!id) return;
    let ativo = true;

    async function carregarPesos() {
      try {
        const dados = await buscarMedicoesDoPaciente(id);
        if (ativo) setPesos(dados);
      } catch (error) {
        console.error("Erro ao carregar medições do paciente:", error);
      }
    }

    void carregarPesos();
    return () => {
      ativo = false;
    };
  }, [id]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardContent}
      showsVerticalScrollIndicator={false}
    >
      <HeaderProntuario
        nomePct={nome}
        idadePct={idade}
        idPct={id}
        objetivoPct={objetivo}
      />

      <NavProntuario activeTab={activeTab} onTabChange={setActiveTab} />

      <View>
        {activeTab === "Diário e Evolução" && (
          <View>
            <EvolucaoDoPeso pesos={pesos} />
            <DiarioDeDieta />
          </View>
        )}

        {activeTab === "Gastos Energéticos" && <GastosEnergeticos uuidPaciente={id} />}

        {activeTab === "Metas Nutricionais" && (
          <MetasNutricionais uuidPaciente={id} nomePaciente={nome} />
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