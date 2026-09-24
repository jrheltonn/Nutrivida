//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------

import { View, Text, StyleSheet } from "react-native";
import React from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
//--------------------------------------------------COMPONENTE PAGE HEADER(PLANO ALIMENTAR)---------------------------------------------------------------------

export function PageHeader({
  nome,
  objetivo,
}: {
  nome: string;
  objetivo: string;
}) {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Prescrever Plano Alimentar</Text>
      <Text style={styles.subtitulo}>
        Paciente: {nome} • Objetivo: {objetivo}
      </Text>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Utilizado no View que engloba o título e o subtitulo
  container: {
    paddingHorizontal: 120,
    paddingVertical: 30,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "#F5F5F5",
  },
  //Estilização do título
  titulo: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#1E293B",
  },
  //Estilização do subtítulo
  subtitulo: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    fontWeight: "regular",
    color: "#64748B",
  },
});
