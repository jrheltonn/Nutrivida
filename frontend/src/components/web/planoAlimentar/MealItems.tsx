//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import Octicons from "@expo/vector-icons/Octicons";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { RegisteredSubstitutes } from "./substituicaoPop/RegisteredSubstitutes";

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
//--------------------------------------------------COMPONENTE ITEM SELECIONADO PARA A REFEIÇÃO(NUTRICIONISTA)---------------------------------------------------------------------
export function MealItems({
  alimento,
  abrirSubstitutos,
}: {
  alimento: Alimentoref;
  abrirSubstitutos: (alimento: Alimentoref) => void;
}) {
  const [quantidade, setQuantidade] = useState("");
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.conteiner_subs}>
      <View style={styles.conteiner}>
        <View style={styles.container_junta}>
          <Text style={styles.text_nome}>{alimento.nome}</Text>
          <View style={styles.conteiner_nutrientes}>
            <Text style={styles.text_kcal}>{alimento.kcal} kcal</Text>
            <Entypo name="dot-single" size={18} color="#E2E8F0" />
            <Text style={styles.text_macro}>P: {alimento.proteina}g</Text>
            <Entypo name="dot-single" size={18} color="#E2E8F0" />
            <Text style={styles.text_macro}>C: {alimento.carb}g</Text>
            <Entypo name="dot-single" size={18} color="#E2E8F0" />
            <Text style={styles.text_macro}>G: {alimento.gordura}g</Text>
          </View>
        </View>
        <View style={styles.conteiner_crud}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={quantidade}
              onChangeText={setQuantidade}
            />
            <Text style={styles.unidade}>g</Text>
          </View>
          <Pressable onPress={() => abrirSubstitutos(alimento)}>
            <Octicons name="arrow-switch" size={18} color="#7a879f" />
          </Pressable>
          <Pressable>
            <Feather name="trash" size={18} color="#EF4444" />
          </Pressable>
        </View>
      </View>
      <RegisteredSubstitutes
        substitutos={[
          { id: 1, nome: "Batata doce", gramas: 100 },
          { id: 2, nome: "Mandioca", gramas: 80 },
          { id: 3, nome: "Batata doce", gramas: 100 },
          { id: 4, nome: "Mandioca", gramas: 80 },
          { id: 5, nome: "Batata doce", gramas: 100 },
          { id: 6, nome: "Mandioca", gramas: 80 },
          { id: 7, nome: "Batata doce", gramas: 100 },
          { id: 8, nome: "Mandioca", gramas: 80 },
        ]}
      />
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  conteiner: {
    backgroundColor: "white",

    width: 640,
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: 150,
  },
  conteiner_subs: {
    width: 640,
    flexDirection: "column",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  conteiner_nutrientes: {
    marginLeft: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  conteiner_crud: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  container_junta: {
    width: 310,
  },
  text_kcal: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#000000",
  },
  text_macro: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    fontWeight: 400,
    color: "#64748B",
  },
  text_nome: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 500,
    color: "#1E293B",
    marginLeft: 20,
  },
  inputContainer: {
    width: 80,
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",

    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    backgroundColor: "#F8FAFC",

    paddingHorizontal: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
    textAlign: "right",

    borderWidth: 0,
    padding: 0,
    ...({ outlineStyle: "none" } as any),
  },

  unidade: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#64748B",
    marginLeft: 2,
  },
});
