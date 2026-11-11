//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, StyleSheet } from "react-native";
import React from "react";
import { MealItems } from "./MealItems";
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
type Substituto = Alimentoref & {
  quantidade: number;
};
//-----------------------------------COMPONENTE TABELA DE ALIMENTOS SELECIONADOS PARA AQUELA REFEIÇÃO---------------------------------------------------------------------
export function MealList({
  alimentos,
  abrirSubstitutos,
  removerAlimento,
  atualizarQuantidade,
  substitutos,
}: {
  alimentos: Alimentoref[];
  abrirSubstitutos: (alimento: Alimentoref) => void;
  removerAlimento: (id: number) => void;
  atualizarQuantidade: (id: number, quantidade: number) => void;
  substitutos: Record<number, Substituto[]>;
}) {
  if (alimentos.length === 0) {
    return null;
  }
  return (
    <View style={styles.lista}>
      {alimentos.map((alimento) => (
        <MealItems
          key={alimento.id}
          alimento={alimento}
          abrirSubstitutos={abrirSubstitutos}
          removerAlimento={removerAlimento}
          atualizarQuantidade={atualizarQuantidade}
          substitutos={substitutos[alimento.id] ?? []}
        />
      ))}
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Style da tabela do banco de refeições
  lista: {
    width: 640,

    borderWidth: 1,
    borderColor: "#E2E8F0",

    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
});
