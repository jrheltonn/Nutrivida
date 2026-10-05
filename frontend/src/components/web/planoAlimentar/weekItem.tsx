import { View, Text, Pressable, StyleSheet } from "react-native";
import React, { useState } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

type Props = {
  diaDaSemana: string;
  ativo: boolean;
  onPress: () => void;
};
export function WeekItem({ diaDaSemana, ativo, onPress }: Props) {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });
  const [texto, setTexto] = useState("");
  if (!fontsLoaded) {
    return null;
  }
  return (
    <Pressable
      style={ativo ? styles.botao_ativo : styles.botao_inativo}
      onPress={onPress}
    >
      <Text style={ativo ? styles.text_ativo : styles.text_inativo}>
        {diaDaSemana}
      </Text>
    </Pressable>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  botao_ativo: {
    borderRadius: "100%",
    width: 35,
    height: 35,
    backgroundColor: "#10B981",
    alignItems: "center",
    justifyContent: "center",
  },
  botao_inativo: {
    borderRadius: "100%",
    borderWidth: 1,
    width: 35,
    height: 35,
    backgroundColor: "transparent",
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  text_ativo: {
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#FFFFFF",
    fontSize: 15,
  },
  text_inativo: {
    fontFamily: "Inter_700Bold",
    fontWeight: 500,
    color: "#64748B",
    fontSize: 15,
  },
});
