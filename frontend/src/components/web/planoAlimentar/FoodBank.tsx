//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { SectionHeaderFoodB } from "./SectionHeaderFoodB";
import { Textfield } from "./Textfield";
import { FrequentFoods } from "./FrequentFoods";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica o alimento puxado do banco de dados com seus respectivos valores nutricionais
type Alimento = {
  id: number;
  nome: string;
  kcal: number;
  proteina: number;
  carboidrato: number;
  gordura: number;
  usos: number;
};
//--------------------------------------------------COMPONENTE FOOD BANK COMPLETO---------------------------------------------------------------------
export function FoodBank() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  const alimentosTeste: Alimento[] = [
    {
      id: 0,
      nome: "Arroz branco cozido",
      kcal: 128,
      proteina: 2.5,
      carboidrato: 28.1,
      gordura: 0.2,
      usos: 1,
    },
    {
      id: 1,
      nome: "Feijão preto cozido",
      kcal: 77,
      proteina: 4.5,
      carboidrato: 14,
      gordura: 0.5,
      usos: 2,
    },
    {
      id: 2,
      nome: "Peito de frango grelhado",
      kcal: 159,
      proteina: 32,
      carboidrato: 0,
      gordura: 2.5,
      usos: 3,
    },
    {
      id: 3,
      nome: "Banana prata",
      kcal: 98,
      proteina: 1.3,
      carboidrato: 26,
      gordura: 0.1,
      usos: 4,
    },
    {
      id: 4,
      nome: "Ovo cozido",
      kcal: 155,
      proteina: 13,
      carboidrato: 1.1,
      gordura: 11,
      usos: 5,
    },
    {
      id: 5,
      nome: "Batata-doce cozida",
      kcal: 77,
      proteina: 0.6,
      carboidrato: 18.4,
      gordura: 0.1,
      usos: 6,
    },
    {
      id: 6,
      nome: "Brócolis cozido",
      kcal: 25,
      proteina: 2.1,
      carboidrato: 4.4,
      gordura: 0.5,
      usos: 7,
    },
    {
      id: 7,
      nome: "Azeite de oliva extra virgem",
      kcal: 884,
      proteina: 0,
      carboidrato: 0,
      gordura: 100,
      usos: 8,
    },
    {
      id: 8,
      nome: "Aveia em flocos",
      kcal: 394,
      proteina: 13.9,
      carboidrato: 66.6,
      gordura: 8.5,
      usos: 9,
    },
    {
      id: 9,
      nome: "Iogurte natural integral",
      kcal: 61,
      proteina: 3.5,
      carboidrato: 4.7,
      gordura: 3.3,
      usos: 10,
    },
    {
      id: 10,
      nome: "Maçã com casca",
      kcal: 56,
      proteina: 0.3,
      carboidrato: 15.2,
      gordura: 0,
      usos: 11,
    },
    {
      id: 11,
      nome: "Carne bovina patinho grelhado",
      kcal: 219,
      proteina: 35.9,
      carboidrato: 0,
      gordura: 7.3,
      usos: 12,
    },
    {
      id: 12,
      nome: "Arroz branco cozido",
      kcal: 128,
      proteina: 2.5,
      carboidrato: 28.1,
      gordura: 0.2,
      usos: 1,
    },
    {
      id: 13,
      nome: "Feijão preto cozido",
      kcal: 77,
      proteina: 4.5,
      carboidrato: 14,
      gordura: 0.5,
      usos: 2,
    },
    {
      id: 14,
      nome: "Peito de frango grelhado",
      kcal: 159,
      proteina: 32,
      carboidrato: 0,
      gordura: 2.5,
      usos: 3,
    },
    {
      id: 15,
      nome: "Banana prata",
      kcal: 98,
      proteina: 1.3,
      carboidrato: 26,
      gordura: 0.1,
      usos: 4,
    },
    {
      id: 16,
      nome: "Ovo cozido",
      kcal: 155,
      proteina: 13,
      carboidrato: 1.1,
      gordura: 11,
      usos: 5,
    },
    {
      id: 17,
      nome: "Batata-doce cozida",
      kcal: 77,
      proteina: 0.6,
      carboidrato: 18.4,
      gordura: 0.1,
      usos: 6,
    },
    {
      id: 18,
      nome: "Brócolis cozido",
      kcal: 25,
      proteina: 2.1,
      carboidrato: 4.4,
      gordura: 0.5,
      usos: 7,
    },
    {
      id: 19,
      nome: "Azeite de oliva extra virgem",
      kcal: 884,
      proteina: 0,
      carboidrato: 0,
      gordura: 100,
      usos: 8,
    },
    {
      id: 20,
      nome: "Aveia em flocos",
      kcal: 394,
      proteina: 13.9,
      carboidrato: 66.6,
      gordura: 8.5,
      usos: 9,
    },
    {
      id: 21,
      nome: "Iogurte natural integral",
      kcal: 61,
      proteina: 3.5,
      carboidrato: 4.7,
      gordura: 3.3,
      usos: 10,
    },
    {
      id: 22,
      nome: "Maçã com casca",
      kcal: 56,
      proteina: 0.3,
      carboidrato: 15.2,
      gordura: 0,
      usos: 11,
    },
    {
      id: 23,
      nome: "Carne bovina patinho grelhado",
      kcal: 219,
      proteina: 35.9,
      carboidrato: 0,
      gordura: 7.3,
      usos: 12,
    },
    {
      id: 24,
      nome: "Maçã com casca",
      kcal: 56,
      proteina: 0.3,
      carboidrato: 15.2,
      gordura: 0,
      usos: 11,
    },
    {
      id: 25,
      nome: "Carne bovina patinho grelhado",
      kcal: 219,
      proteina: 35.9,
      carboidrato: 0,
      gordura: 7.3,
      usos: 12,
    },
  ];
  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <SectionHeaderFoodB />
      <Textfield />
      <FrequentFoods alimentos={alimentosTeste} />
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Utilizado no View que engloba o título e o subtitulo
  container: {
    paddingHorizontal: 64,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "#F5F5F5",
    width: 640,
  },
});
