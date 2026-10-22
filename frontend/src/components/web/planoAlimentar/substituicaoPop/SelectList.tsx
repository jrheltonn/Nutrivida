//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { SearchItem } from "./SearchItem";
import { SelectSubstitute } from "./SelectSubstitute";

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
//--------------------------------------------------COMPONENTE QUE AGRUPA SUBSTITUTOS ESCOLHIDOS(NUTRICIONISTA)---------------------------------------------------------------------
export function SelectList({
  alimentos,
  removerAlimento,
  atualizarQuantidade,
}: {
  alimentos: Substituto[];
  removerAlimento: (id: number) => void;
  atualizarQuantidade: (id: number, quantidade: number) => void;
}) {
  if (alimentos.length === 0) {
    return null;
  }
  return (
    <View>
      <Text style={styles.text}>Substitutos selecionados</Text>
      <View style={styles.lista}>
        <ScrollView
          showsVerticalScrollIndicator={true}
          contentContainerStyle={styles.scrollContent}
        >
          {alimentos.map((alimento) => (
            <SelectSubstitute
              key={alimento.id}
              alimento={alimento}
              removerAlimento={removerAlimento}
              atualizarQuantidade={atualizarQuantidade}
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
