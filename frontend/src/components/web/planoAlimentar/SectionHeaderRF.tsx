//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
//--------------------------------------------------COMPONENTE HEADER DA SEÇÃO(MEAL BANK)---------------------------------------------------------------------
export function SectionHeaderRF() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View>
      <Text style={styles.titulo}>Refeições do Dia</Text>
      <Text style={styles.subtitulo}>
        Monte a rotina dietética distribuindo as porções.
      </Text>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Estilização do título
  titulo: {
    fontSize: 18,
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
