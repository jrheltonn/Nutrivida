//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import { CheckBottom } from "./CheckBottom";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { AdicionarManualmente } from "./adicionarManualmente";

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
//--------------------------------------------------COMPONENTE DE TODOS OS BOTÕES(Cheacks + pesquisa) POP UP SUBSTITUTOS(NUTRICIONISTA)---------------------------------------------------------------------
export function AllBottoms({
  adicionandoSubstituto,
  onBuscar,
}: {
  adicionandoSubstituto: (alimento: Alimentoref) => void;
  onBuscar: (filtros: {
    carb: boolean;
    proteina: boolean;
    gordura: boolean;
  }) => void;
}) {
  const [carboidratoAtivo, setCarboidratoAtivo] = useState(false);
  const [proteinaAtiva, setProteinaAtiva] = useState(false);
  const [gorduraAtiva, setGorduraAtiva] = useState(false);
  //Flag
  const [adicionarManualmente, setAdicionarManualmente] = useState(false);
  function abrirManualmente() {
    // Lógica para abrir adicionar alimentos substitutos manualmente(pop up)
    setAdicionarManualmente(true);
  }
  function fecharSubstitutos() {
    // Lógica para fechar adicionar alimentos substitutos manualmente(pop up)
    setAdicionarManualmente(false);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nutrientes para equivalência</Text>
      <View style={styles.container_bottom}>
        <CheckBottom
          label="Carboidratos"
          ativo={carboidratoAtivo}
          setAtivo={setCarboidratoAtivo}
        />
        <CheckBottom
          label="Proteínas"
          ativo={proteinaAtiva}
          setAtivo={setProteinaAtiva}
        />
        <CheckBottom
          label="Gorduras"
          ativo={gorduraAtiva}
          setAtivo={setGorduraAtiva}
        />
      </View>
      <View style={styles.container_bottom}>
        <Pressable
          style={styles.botao_search}
          onPress={() =>
            onBuscar({
              carb: carboidratoAtivo,
              proteina: proteinaAtiva,
              gordura: gorduraAtiva,
            })
          }
        >
          <EvilIcons name="search" size={26} color="white" />
          <Text style={styles.text_search}>Buscar alimentos</Text>
        </Pressable>
        <Pressable style={styles.botao_manual} onPress={abrirManualmente}>
          <EvilIcons name="search" size={26} color="#03ba7f" />
          <Text style={styles.search_manual}>Buscar manualmente</Text>
        </Pressable>
      </View>
      <AdicionarManualmente
        visible={adicionarManualmente}
        onClose={fecharSubstitutos}
        adicionandoSubstituto={adicionandoSubstituto}
      />
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Container que agrupa todos os botões
  container: {
    marginTop: 10,
    paddingHorizontal: 32,
  },
  //Conatiner que agrupa botões na mesma linha - check + pesquisa
  container_bottom: {
    gap: 15,
    flexDirection: "row",
    marginTop: 10,
  },
  //Estilização do botão de pesquisa
  botao_search: {
    height: 42,
    width: 180,
    borderRadius: 12,
    backgroundColor: "#03ba7f",
    gap: 5,
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 15,
  },
  //Estilização do botão de pesquisa manual
  botao_manual: {
    height: 42,
    width: 210,
    borderRadius: 12,
    backgroundColor: "white",
    gap: 5,
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 15,
    borderWidth: 2,
    borderColor: "#03ba7f",
  },
  //Estilização do texto da seção
  text: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#1E293B",
  },
  //Estilização do texto do botão de pesquisa
  text_search: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#FFFFFF",
  },
  //Estilização do texto do botão de pesquisa manual
  search_manual: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#03ba7f",
  },
});
