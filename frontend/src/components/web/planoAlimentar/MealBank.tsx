//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, ScrollView } from "react-native";
import React, { useState } from "react";
import { SectionHeaderRF } from "./SectionHeaderRF";
import { MealHeader } from "./MealHeader";
import { MealList } from "./MealList";
import { MealSubtotal } from "./MealSubtotal";
import { SeletorSemana } from "./SeletorSemana";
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
//--------------------------------------------------COMPONENTE MEAL BANK COMPLETO---------------------------------------------------------------------
export function MealBank() {
  const alimentosTeste: Alimentoref[] = [
    {
      id: 0,
      nome: "Arroz branco cozido",
      kcal: 128,
      proteina: 2.5,
      carb: 28.1,
      gordura: 0.2,
    },
    {
      id: 1,
      nome: "Feijão preto cozido",
      kcal: 77,
      proteina: 4.5,
      carb: 14,
      gordura: 0.5,
    },
    {
      id: 2,
      nome: "Peito de frango grelhado",
      kcal: 159,
      proteina: 32,
      carb: 0,
      gordura: 2.5,
    },
  ];
  return (
    <View style={styles.container}>
      <SectionHeaderRF />
      <SeletorSemana />
      <View style={styles.mealsArea}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={true}
        >
          <View>
            <MealHeader
              nomeRef="Café da Manhã"
              imgPath={require("../../../../assets/images/flat-white.png")}
            />
            <MealList alimentos={alimentosTeste} />
            <MealSubtotal
              kcal={659}
              proteina={57.5}
              carb={70.2}
              gordura={14.65}
            />
          </View>
          <View>
            <MealHeader
              nomeRef="Almoço"
              imgPath={require("../../../../assets/images/chicken-biryani.png")}
            />
            <MealList alimentos={alimentosTeste} />
            <MealSubtotal
              kcal={659}
              proteina={57.5}
              carb={70.2}
              gordura={14.65}
            />
          </View>
          <View>
            <MealHeader
              nomeRef="Lanche da tarde"
              imgPath={require("../../../../assets/images/bread.png")}
            />
            <MealList alimentos={alimentosTeste} />
            <MealSubtotal
              kcal={659}
              proteina={57.5}
              carb={70.2}
              gordura={14.65}
            />
          </View>
          <View>
            <MealHeader
              nomeRef="Jantar"
              imgPath={require("../../../../assets/images/red-soup.png")}
            />
            <MealList alimentos={alimentosTeste} />
            <MealSubtotal
              kcal={659}
              proteina={57.5}
              carb={70.2}
              gordura={14.65}
            />
          </View>
          <View>
            <MealHeader
              nomeRef="Extra"
              imgPath={require("../../../../assets/images/cereal-bar.png")}
            />
            <MealList alimentos={alimentosTeste} />
            <MealSubtotal
              kcal={659}
              proteina={57.5}
              carb={70.2}
              gordura={14.65}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Engloba todos os elementos presentes no meal bank
  container: {
    flex: 1,
    width: 655,
  },
  //Usado para distanciar os elementos dentro do scroll
  content: {
    gap: 20,
  },
  //Usado para determinar a área do scroll
  mealsArea: {
    height: 477,
    overflow: "hidden",
    marginTop: 12,
  },
});
