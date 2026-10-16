//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import EvilIcons from "@expo/vector-icons/EvilIcons";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica as propriedades do texto, uma string + um set para setar a string
type TextfieldProps = {
  texto: string;
  setTexto: (texto: string) => void;
};
//--------------------------------------------------COMPONENTE BARRA DE PESQUISA(FOOD BANK)---------------------------------------------------------------------
export function Textfield({ texto, setTexto }: TextfieldProps) {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.searchContainer}>
      <EvilIcons name="search" size={18} color="#64748B" />
      <TextInput
        placeholder="Buscar alimento..."
        value={texto}
        onChangeText={setTexto}
        style={styles.textField}
      ></TextInput>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  textField: {
    flex: 1,
    height: "100%",

    color: "#64748B",
    fontFamily: "Inter_400Regular",
    fontSize: 14,

    marginLeft: 8,
    paddingVertical: 0,

    ...({ outlineStyle: "none" } as any),
  },
  searchContainer: {
    width: 640,
    height: 42,
    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",

    paddingHorizontal: 12,
    marginTop: 20,
  },
});
