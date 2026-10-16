//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { SectionHeaderFoodB } from "./SectionHeaderFoodB";
import { Textfield } from "./Textfield";
import { FrequentFoods } from "./FrequentFoods";
import { buscarAlimentos } from "@/services/alimentos";
import { SkeletonFoodBank } from "./SkeletonFoodBank";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica o alimento puxado do banco de dados com seus respectivos valores nutricionais
type Alimento = {
  id: number;
  nome: string;
  kcal: number;
  proteina: number;
  carboidrato: number;
  gordura: number;
};
//--------------------------------------------------COMPONENTE FOOD BANK COMPLETO---------------------------------------------------------------------
export function FoodBank() {
  const [alimentos, setAlimentos] = useState<Alimento[]>([]);
  const [carregando, setCarregando] = useState(true);
  useEffect(() => {
    async function carregarAlimentos() {
      try {
        setCarregando(true);
        const dados = await buscarAlimentos();
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const alimentosFormatados = dados.map((alimento) => ({
          id: alimento.id_alimento,
          nome: alimento.descricao,
          kcal: alimento.energia_kcal,
          proteina: alimento.proteina_g,
          carboidrato: alimento.carboidratos_g,
          gordura: alimento.lipidios_g,
        }));

        setAlimentos(alimentosFormatados);
      } catch (erro) {
        console.error("Erro ao carregar alimentos:", erro);
      } finally {
        setCarregando(false);
      }
    }
    carregarAlimentos();
  }, []);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });
  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <SectionHeaderFoodB />
      <Textfield />
      {carregando ? (
        <SkeletonFoodBank />
      ) : (
        <FrequentFoods alimentos={alimentos} />
      )}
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
