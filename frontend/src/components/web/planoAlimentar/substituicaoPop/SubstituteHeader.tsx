//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Pressable, StyleSheet } from "react-native";
import React from "react";
import Feather from "@expo/vector-icons/Feather";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Recebe a função para fechar o pop up
type Props = {
  onClose: () => void;
};
//--------------------------------------------------COMPONENTE HEADER DO POP UP DE SUSBSTITUIÇÃO(NUTRICIONISTA)---------------------------------------------------------------------
export function SubstituteHeader({ onClose }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.container_text}>
        <Text style={styles.titulo}>Alimentos Substitutos</Text>
        <Text style={styles.subtitulo}>
          Escolha nutrientes equivalentes e adicione opções para substituir o
          alimento selecionado.
        </Text>
      </View>
      <Pressable onPress={onClose}>
        <Feather name="x" size={24} color="#8a90a2" style={styles.icon} />
      </Pressable>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Utilizado no View que engloba o título e o subtitulo
  container_text: {
    paddingHorizontal: 32,
    paddingVertical: 20,
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  container: {
    flexDirection: "row",
    gap: 100,
  },
  icon: {
    marginTop: 25,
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
    marginTop: 4,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    fontWeight: "regular",
    color: "#64748B",
  },
});
