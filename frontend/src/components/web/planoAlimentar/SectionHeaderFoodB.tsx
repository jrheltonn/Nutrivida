//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState } from "react";
//--------------------------------------------------COMPONENTE HEADER DA SEÇÃO(FOOD BANK)---------------------------------------------------------------------
export function SectionHeaderFoodB() {
  return (
    <View>
      <Text style={styles.titulo}>Banco de Alimentos (TACO)</Text>
      <Text style={styles.subtitulo}>
        Selecione e adicione os alimentos às refeições do paciente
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
