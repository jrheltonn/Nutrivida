//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Pressable, StyleSheet } from "react-native";
import React from "react";
import Entypo from "@expo/vector-icons/Entypo";
import Ionicons from "@expo/vector-icons/Ionicons";
import AntDesign from "@expo/vector-icons/AntDesign";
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
//--------------------------------------------------COMPONENTE ITEM DA TABELA DE RECOMENDAÇÃO(FOOD BANK)---------------------------------------------------------------------
export function FoodItem({
  alimento,
  adicionarAlimento,
}: {
  alimento: Alimentoref;
  adicionarAlimento: (alimento: Alimentoref) => void;
}) {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <Pressable onPress={() => adicionarAlimento(alimento)}>
      <View style={styles.container}>
        <View>
          <Text style={styles.text_alimento}>{alimento.nome}</Text>
          <View style={styles.container_macro}>
            <Text style={styles.text_kcal}>{alimento.kcal} kcal</Text>
            <AntDesign
              name="line"
              size={10}
              color="#E2E8F0"
              style={{ transform: [{ rotate: "90deg" }] }}
            />
            <View style={styles.gap_macros_grama}>
              <Entypo name="dot-single" size={18} color="#F43F5E" />
              <Text style={styles.text_macro}>P: {alimento.proteina}g</Text>
            </View>
            <View style={styles.gap_macros_grama}>
              <Entypo name="dot-single" size={18} color="#3B82F6" />
              <Text style={styles.text_macro}>C: {alimento.carb}g</Text>
            </View>
            <View style={styles.gap_macros_grama}>
              <Entypo name="dot-single" size={18} color="#EAB308" />
              <Text style={styles.text_macro}>G: {alimento.gordura}g</Text>
            </View>
          </View>
        </View>
      </View>
    </Pressable>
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
    justifyContent: "space-between",

    width: 640,
    height: 68,

    paddingHorizontal: 14,
  },
  //Estilização do texto do nome do alimento
  text_alimento: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "black",
  },
  //Estilização do container que engloba as informações nutricionais
  container_macro: {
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
  //Estilização do círculo
  circulo_add: {
    borderRadius: "100%",
    height: 32,
    width: 32,
    backgroundColor: "#ECFDF5",
    alignItems: "center",
    justifyContent: "center",
  },
});
