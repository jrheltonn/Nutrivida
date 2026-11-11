//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { SearchItem } from "./SearchItem";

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
//--------------------------------------------------COMPONENTE QUE AGRUPA SUBSTITUTOS RECOMENDADOAS(NUTRICIONISTA)---------------------------------------------------------------------
export function SearchList({
  alimentos,
  substitutos,
  adicionandoSubstituto,
}: {
  alimentos: Alimentoref[];
  substitutos: Alimentoref[];
  adicionandoSubstituto: (alimento: Alimentoref) => void;
}) {
  if (alimentos.length === 0) {
    return null;
  }
  return (
    <View>
      <Text style={styles.text}>Resultados encontrados</Text>
      <View style={styles.lista}>
        <ScrollView
          showsVerticalScrollIndicator={true}
          contentContainerStyle={styles.scrollContent}
        >
          {alimentos.map((alimento) => (
            <SearchItem
              key={alimento.id}
              alimentoSub={alimento}
              adicionado={substitutos.some((item) => item.id === alimento.id)}
              adicionandoSubstituto={adicionandoSubstituto}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Style da tabela do banco de refeições
  lista: {
    width: 752,

    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,

    marginLeft: 32,
    marginTop: 10,

    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  //Estilização do texto
  text: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#1E293B",
    marginLeft: 32,
    marginTop: 15,
  },
  //Estilização do scroll
  scrollContent: {
    flexGrow: 0,
    maxHeight: 204,
  },
});
