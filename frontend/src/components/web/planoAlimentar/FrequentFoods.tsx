//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { FoodItem } from "./FoodItem";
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
//-----------------------------------------COMPONENTE TABELA DE ALIMENTAS MAIS USADOS PELO NUTRICIONISTA---------------------------------------------------------------------
export function FrequentFoods({ alimentos }: { alimentos: Alimento[] }) {
  const alimentosExibidos = alimentos.sort((a, b) => b.usos - a.usos);
  if (alimentosExibidos.length === 0) {
    return null;
  }
  return (
    <View style={styles.lista}>
      <ScrollView
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {alimentosExibidos.map((alimento) => (
          <FoodItem key={alimento.id} alimento={alimento} />
        ))}
      </ScrollView>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Style da tabela do banco de alimentos
  lista: {
    width: 640,

    marginTop: 5,

    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,

    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  scrollContent: {
    flexGrow: 0,
    maxHeight: 477,
  },
});
