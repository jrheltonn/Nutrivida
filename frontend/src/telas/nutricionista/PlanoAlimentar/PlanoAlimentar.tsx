//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { BottomBar } from "@/components/web/planoAlimentar/BottomBar";
import { FoodBank } from "@/components/web/planoAlimentar/FoodBank";
import {
  MealBank,
  MealBankRef,
} from "@/components/web/planoAlimentar/MealBank";
import { PageHeader } from "@/components/web/planoAlimentar/PageHeader";
import React, { useRef } from "react";
import { View, StyleSheet } from "react-native";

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
//--------------------------------------------------PÁGINA CONSTRUTOR DE REFEIÇÕES(NUTRICIONISTA)---------------------------------------------------------------------
export function PlanoAlimentar() {
  //Ref permite acessar alguma coisa diretamente
  //Essa ref terá acesso a essa função de adicionar
  const mealBankRef = useRef<MealBankRef>(null);

  function adicionarAlimento(alimento: Alimentoref) {
    //Conecta a referencia, vê se não é null e executa a função
    mealBankRef.current?.adicionarAlimento(alimento);
  }
  const planoTeste = {
    kcalPlano: 1420,
    proPlano: 95,
    carbPlano: 160,
    gorPlano: 48,
  };

  const objetivoTeste = {
    kcalObj: 1800,
    proObj: 120,
    carbObj: 200,
    gorObj: 60,
  };
  return (
    <>
      <PageHeader nome="Mariana de Souza Oliveira" objetivo="Hipertrofia" />
      <View style={styles.meu_container}>
        <FoodBank adicionarAlimento={adicionarAlimento} />
        <MealBank ref={mealBankRef} />
      </View>
      <BottomBar infoObj={objetivoTeste} infoPlano={planoTeste} />
    </>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  meu_container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    flexDirection: "row",
    gap: 100,
  },
});
