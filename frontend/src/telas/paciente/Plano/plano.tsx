import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "@/components/mobile/Navbarmob";
import React, { useEffect, useMemo, useState } from "react";
import PlanoDia from "@/components/mobile/planoAlimentar/PlanoDia";
import { useAuth } from "@/context/AuthContext";
import { buscarDietasPaciente, type DietaPaciente } from "@/services/dietas";
import { buscarAlimentos, type AlimentoBanco } from "@/services/alimentos";
import DocumentosPaciente from "@/components/mobile/planoAlimentar/DocumentosPaciente";

const DIAS = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
  "Domingo",
];

export default function PlanoPaciente() {
  const { usuario } = useAuth();
  const uuidPaciente = usuario?.uuid;

  const [dieta, setDieta] = useState<DietaPaciente | null>(null);
  const [alimentos, setAlimentos] = useState<AlimentoBanco[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!uuidPaciente) return;
    let cancelado = false;

    setCarregando(true);
    setErro(null);

    Promise.all([buscarDietasPaciente(uuidPaciente), buscarAlimentos()])
      .then(([dietas, listaAlimentos]) => {
        if (cancelado) return;

        setDieta(dietas[0] ?? null);
        setAlimentos(listaAlimentos);
      })
      .catch((e) => {
        if (!cancelado)
          setErro(e instanceof Error ? e.message : "Erro ao carregar o plano.");
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [uuidPaciente]);

  const alimentosPorId = useMemo(
    () => new Map(alimentos.map((a) => [a.id_alimento, a])),
    [alimentos],
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.linha}>
          <Text style={styles.title}>Plano Alimentar</Text>
          <Text style={styles.description}>
            Organização semanal das refeições
          </Text>
        </View>

        {carregando ? (
          <ActivityIndicator style={styles.status} />
        ) : erro ? (
          <Text style={[styles.status, styles.erro]}>{erro}</Text>
        ) : !dieta ? (
          <Text style={[styles.status, styles.description]}>
            Seu nutricionista ainda não cadastrou um plano alimentar.
          </Text>
        ) : (
          <View style={styles.containerDias}>
            {DIAS.map((nome, i) => (
              <PlanoDia
                key={nome}
                diaSemana={nome}
                dia={dieta.dias.find((d) => d.dia_da_semana === i + 1)}
                alimentos={alimentosPorId}
              />
            ))}
          </View>
        )}
        {uuidPaciente && <DocumentosPaciente uuidPaciente={uuidPaciente} />}
      </ScrollView>
      <Navbar activeTab="Plano" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  title: {
    color: "#000000",
    fontSize: 24,
    fontWeight: "bold",
  },
  description: {
    color: "#686363",
    fontSize: 14,
  },

  status: {
    marginTop: 20,
  },
  erro: {
    color: "#B00020",
  },

  containerDias: {
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 5,
    gap: 10,
  },

  linha: {
    borderBottomWidth: 1.8,
    borderBottomColor: "#c7c7c7ff",
    paddingBottom: 20,
  },
});
