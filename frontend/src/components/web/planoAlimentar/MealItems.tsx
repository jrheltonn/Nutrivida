//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import Octicons from "@expo/vector-icons/Octicons";
import { RegisteredSubstitutes } from "./substituicaoPop/RegisteredSubstitutes";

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
//--------------------------------------------------COMPONENTE ITEM SELECIONADO PARA A REFEIÇÃO(NUTRICIONISTA)---------------------------------------------------------------------
export function MealItems({
  alimento,
  abrirSubstitutos,
  removerAlimento,
  atualizarQuantidade,
}: {
  alimento: Alimentoref;
  abrirSubstitutos: (alimento: Alimentoref) => void;
  removerAlimento: (id: number) => void;
  atualizarQuantidade: (id: number, quantidade: number) => void;
}) {
  const [quantidade, setQuantidade] = useState("");
  //Usado quando terminou de digitar
  const [quantidadeConfirmada, setQuantidadeConfirmada] = useState(0);
  //Função para alterar os detalhes nutricionais de acordo com as grams
  function alteraInfo(quantidade: number, info: number) {
    return ((info * quantidade) / 100).toFixed(1);
  }
  return (
    <View style={styles.conteiner_subs}>
      <View style={styles.conteiner}>
        <View style={styles.container_junta}>
          <Text style={styles.text_nome}>{alimento.nome}</Text>
          <View style={styles.conteiner_nutrientes}>
            <Text style={styles.text_kcal} numberOfLines={1}>
              {alteraInfo(Number(quantidadeConfirmada), alimento.kcal)} kcal
            </Text>
            <Entypo name="dot-single" size={18} color="#E2E8F0" />
            <Text style={styles.text_macro} numberOfLines={1}>
              P: {alteraInfo(Number(quantidadeConfirmada), alimento.proteina)}g
            </Text>
            <Entypo name="dot-single" size={18} color="#E2E8F0" />
            <Text style={styles.text_macro} numberOfLines={1}>
              C: {alteraInfo(Number(quantidadeConfirmada), alimento.carb)}g
            </Text>
            <Entypo name="dot-single" size={18} color="#E2E8F0" />
            <Text style={styles.text_macro} numberOfLines={1}>
              G: {alteraInfo(Number(quantidadeConfirmada), alimento.gordura)}g
            </Text>
          </View>
        </View>
        <View style={styles.conteiner_crud}>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={quantidade}
              onChangeText={setQuantidade}
              keyboardType="decimal-pad"
              maxLength={5}
              onBlur={() => {
                const gramas = Number(quantidade.replace(",", ".")) || 0;
                setQuantidadeConfirmada(gramas);
                atualizarQuantidade(alimento.id, gramas);
              }}
            />
            <Text style={styles.unidade}>g</Text>
          </View>
          <Pressable onPress={() => abrirSubstitutos(alimento)}>
            <Octicons name="arrow-switch" size={18} color="#7a879f" />
          </Pressable>
          <Pressable onPress={() => removerAlimento(alimento.id)}>
            <Feather name="trash" size={18} color="#EF4444" />
          </Pressable>
        </View>
      </View>
      <RegisteredSubstitutes
        substitutos={[
          { id: 1, nome: "Batata doce", gramas: 100 },
          { id: 2, nome: "Mandioca", gramas: 80 },
          { id: 3, nome: "Batata doce", gramas: 100 },
          { id: 4, nome: "Mandioca", gramas: 80 },
          { id: 5, nome: "Batata doce", gramas: 100 },
          { id: 6, nome: "Mandioca", gramas: 80 },
          { id: 7, nome: "Batata doce", gramas: 100 },
          { id: 8, nome: "Mandioca", gramas: 80 },
        ]}
      />
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  conteiner: {
    backgroundColor: "white",

    width: 640,
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: 50,
  },
  conteiner_subs: {
    width: 640,
    flexDirection: "column",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  conteiner_nutrientes: {
    marginLeft: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  conteiner_crud: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  container_junta: {
    width: 410,
  },
  text_kcal: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#000000",
  },
  text_macro: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    fontWeight: 400,
    color: "#64748B",
  },
  text_nome: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 500,
    color: "#1E293B",
    marginLeft: 20,
  },
  inputContainer: {
    width: 80,
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",

    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    backgroundColor: "#F8FAFC",

    paddingHorizontal: 10,
  },

  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
    textAlign: "right",

    borderWidth: 0,
    padding: 0,
    ...({ outlineStyle: "none" } as any),
  },

  unidade: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#64748B",
    marginLeft: 2,
  },
});
