//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Pressable, StyleSheet } from "react-native";
import React from "react";
import Entypo from "@expo/vector-icons/Entypo";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Representa o nome do macronutriente, um booleano para saber se o botão ta ativo ou não e o set para mudar o booleano
type props = {
  label: string;
  ativo: boolean;
  setAtivo: React.Dispatch<React.SetStateAction<boolean>>;
};
//--------------------------------------------------COMPONENTE BOTÃO DE CHECK (NUTRICIONISTA)---------------------------------------------------------------------
export function CheckBottom({ label, ativo, setAtivo }: props) {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <Pressable
      style={[styles.botao, ativo && styles.botao_ativo]}
      onPress={() => setAtivo((ativo) => !ativo)}
    >
      <View
        style={[styles.container_check, ativo && styles.container_check_ativo]}
      >
        {ativo && <Entypo name="check" size={14} color="#10B981" />}
      </View>
      <Text style={[styles.text_normal, ativo && styles.texto_ativo]}>
        {label}
      </Text>
    </Pressable>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Estilização do botão desativado
  botao: {
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#E2E8F0",
    height: 42,
    minWidth: 180,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    gap: 15,
  },
  //Estilização do botão ativado
  botao_ativo: {
    borderColor: "#34D399",
    backgroundColor: "#F0FDF9",
  },
  //Une os elementos presentes dentro do botão desativo
  container_check: {
    width: 22,
    height: 22,
    borderRadius: "100%",
    borderWidth: 2,
    borderColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 15,
  },
  //Une os elementos presentes dentro do botão ativo
  container_check_ativo: {
    borderColor: "#34D399",
    backgroundColor: "#D1FAE5",
  },
  //Estilização de texto do botão desativado
  text_normal: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#1E293B",
  },
  //Estilização de texto do botão ativado
  texto_ativo: {
    color: "#047857",
  },
});
