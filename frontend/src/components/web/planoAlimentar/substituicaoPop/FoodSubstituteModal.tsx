//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  Pressable,
} from "react-native";
import React, { useState } from "react";
import { SubstituteHeader } from "./SubstituteHeader";
import { FoodSelect } from "./FoodSelect";
import { AllBottoms } from "./AllBottoms";
import { SearchList } from "./SearchList";
import { SelectList } from "./SelectList";
import Entypo from "@expo/vector-icons/Entypo";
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
//Indica se o modal está visivel,função para fechar o pop up e qual alimento estamos nos referindo
type Props = {
  alimento: Alimentoref | null;
  visible: boolean;
  onClose: () => void;
};
//--------------------------------------------------COMPONENTE POP UP SUBSTITUTOS(NUTRICIONISTA)---------------------------------------------------------------------
export function FoodSubstituteModal({ alimento, visible, onClose }: Props) {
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
    {
      id: 3,
      nome: "Arroz branco cozido",
      kcal: 128,
      proteina: 2.5,
      carb: 28.1,
      gordura: 0.2,
    },
    {
      id: 4,
      nome: "Feijão preto cozido",
      kcal: 77,
      proteina: 4.5,
      carb: 14,
      gordura: 0.5,
    },
    {
      id: 5,
      nome: "Peito de frango grelhado",
      kcal: 159,
      proteina: 32,
      carb: 0,
      gordura: 2.5,
    },
    {
      id: 6,
      nome: "Arroz branco cozido",
      kcal: 128,
      proteina: 2.5,
      carb: 28.1,
      gordura: 0.2,
    },
    {
      id: 7,
      nome: "Feijão preto cozido",
      kcal: 77,
      proteina: 4.5,
      carb: 14,
      gordura: 0.5,
    },
    {
      id: 8,
      nome: "Peito de frango grelhado",
      kcal: 159,
      proteina: 32,
      carb: 0,
      gordura: 2.5,
    },
  ];
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <SubstituteHeader onClose={onClose} />
          <ScrollView
            style={styles.scroll}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={styles.scrollContent}
          >
            <FoodSelect alimento={alimento} />
            <AllBottoms />
            <SearchList alimentos={alimentosTeste} />
            <SelectList alimentos={alimentosTeste} />
            <View style={styles.container_botao}>
              <Pressable style={styles.botao_cancelar} onPress={onClose}>
                <Text style={styles.text_botao_cancel}>Cancelar</Text>
              </Pressable>
              <Pressable style={styles.botao_adiciona}>
                <Entypo name="check" size={16} color="white" />
                <Text style={styles.text_botao}>Salvar substitutos</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Overlay para deixar o fundo desfocado
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  //Container que une o que ta presente no modal
  modalContainer: {
    width: "80%",
    maxWidth: 850,
    minHeight: 500,
    maxHeight: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    // sombra
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  //Estilização do conteúdo do scroll
  scrollContent: {
    paddingBottom: 10,
  },
  //Define como o scroll cresce
  scroll: {
    flex: 1,
  },
  //Estilização do botão de adicionar
  botao_adiciona: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    borderRadius: 8,
    backgroundColor: "#05ba7f",
    height: 32,
    width: 160,
  },
  //Estilização do botão de cancelar
  botao_cancelar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#eff1f4",
    height: 32,
    width: 80,
  },
  //Container que agrupa os botões
  container_botao: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
    marginLeft: 32,
  },
  //Estilização do texto do botão de adicionar
  text_botao: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "white",
  },
  //Estilização do texto do botão de cancelar
  text_botao_cancel: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#2e3352",
  },
});
