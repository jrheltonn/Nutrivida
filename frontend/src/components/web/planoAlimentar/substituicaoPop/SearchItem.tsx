//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica o alimento puxado do banco de dados com seus respectivos valores nutricionais
type Alimentoref = {
  id: number;
  nome: string;
  kcal: number;
  proteina: number;
  carb: number;
  gordura: number;
};
//--------------------------------------------------COMPONENTE ITEM DA PESQUISA DE SUBSTITUIÇÃO(NUTRICIONISTA)---------------------------------------------------------------------
export function SearchItem({ alimentoSub }: { alimentoSub: Alimentoref }) {
  const [adicionado, setAdicionado] = useState(false);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <Text style={styles.text_alimento}>{alimentoSub.nome}</Text>
      <View style={styles.container_macro}>
        <Text style={styles.text_kcal}>{alimentoSub.kcal} kcal</Text>
        <View style={styles.gap_macros_grama}>
          <Entypo name="dot-single" size={18} color="#F43F5E" />
          <Text style={styles.text_macro}>P: {alimentoSub.proteina}g</Text>
        </View>
        <View style={styles.gap_macros_grama}>
          <Entypo name="dot-single" size={18} color="#3B82F6" />
          <Text style={styles.text_macro}>C: {alimentoSub.carb}g</Text>
        </View>
        <View style={styles.gap_macros_grama}>
          <Entypo name="dot-single" size={18} color="#EAB308" />
          <Text style={styles.text_macro}>G: {alimentoSub.gordura}g</Text>
        </View>
      </View>
      <Pressable
        style={[styles.botao, adicionado && styles.botao_adicionado]}
        onPress={() => setAdicionado(!adicionado)}
      >
        {adicionado ? (
          <Entypo name="check" size={16} color="white" />
        ) : (
          <Entypo name="plus" size={24} color="#2fcb94" />
        )}
        <Text
          style={[
            styles.text_botao,
            adicionado && styles.text_botao_adicionado,
          ]}
        >
          {adicionado ? "Adicionado" : "Adicionar"}
        </Text>
      </Pressable>
    </View>
  );
}

//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Estilização do container que engloba o alimento + valores nutricionais + botão de adicionar
  container: {
    backgroundColor: "white",
    borderColor: "#E2E8F0",
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",

    width: 752,
    height: 68,

    paddingHorizontal: 14,
  },
  //Estilização do texto do botão antes do item ser selecionado
  text_botao: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#2fcb94",
  },
  //Estilização do texto do botão do item selecionado
  text_botao_adicionado: {
    color: "#FFFFFF",
  },
  //Estilização do texto do nome do alimento
  text_alimento: {
    width: 260,
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "black",
  },
  //Estilização do container que engloba as informações nutricionais
  container_macro: {
    width: 320,
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  //Estilização do texto da kcal
  text_kcal: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#10B981",
  },
  //Estilização do texto dos macronutrientes
  text_macro: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    fontWeight: "regular",
    color: "#64748B",
  },
  //Estilização do Container que engloba o circulo colorido + macronutriente
  gap_macros_grama: {
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
  },
  //Estilização do botão antes de ser selecionado
  botao: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  //Estilização do botão selecionado
  botao_adicionado: {
    backgroundColor: "#58D3AA",
    paddingHorizontal: 14,
    height: 35,
    borderRadius: 8,
  },
});
