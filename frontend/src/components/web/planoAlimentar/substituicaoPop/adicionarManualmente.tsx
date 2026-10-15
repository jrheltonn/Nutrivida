//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Modal, StyleSheet, Pressable } from "react-native";
import React from "react";
import { Textfield } from "../Textfield";
import { FrequentFoods } from "../FrequentFoods";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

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
//Indica se o modal está visivel e a função para fechar o pop up
type Props = {
  visible: boolean;
  onClose: () => void;
};
//--------------------------------------------------COMPONENTE POP UP SUBSTITUTOS ADICIONADOS MANUALMENTE(NUTRICIONISTA)---------------------------------------------------------------------
export function AdicionarManualmente({ visible, onClose }: Props) {
  const alimentosTeste: Alimento[] = [
    {
      id: 0,
      nome: "Arroz branco cozido",
      kcal: 128,
      proteina: 2.5,
      carboidrato: 28.1,
      gordura: 0.2,
      usos: 1,
    },
    {
      id: 1,
      nome: "Feijão preto cozido",
      kcal: 77,
      proteina: 4.5,
      carboidrato: 14,
      gordura: 0.5,
      usos: 2,
    },
    {
      id: 2,
      nome: "Peito de frango grelhado",
      kcal: 159,
      proteina: 32,
      carboidrato: 0,
      gordura: 2.5,
      usos: 3,
    },
    {
      id: 3,
      nome: "Banana prata",
      kcal: 98,
      proteina: 1.3,
      carboidrato: 26,
      gordura: 0.1,
      usos: 4,
    },
    {
      id: 4,
      nome: "Ovo cozido",
      kcal: 155,
      proteina: 13,
      carboidrato: 1.1,
      gordura: 11,
      usos: 5,
    },
    {
      id: 5,
      nome: "Batata-doce cozida",
      kcal: 77,
      proteina: 0.6,
      carboidrato: 18.4,
      gordura: 0.1,
      usos: 6,
    },
    {
      id: 6,
      nome: "Brócolis cozido",
      kcal: 25,
      proteina: 2.1,
      carboidrato: 4.4,
      gordura: 0.5,
      usos: 7,
    },
    {
      id: 7,
      nome: "Azeite de oliva extra virgem",
      kcal: 884,
      proteina: 0,
      carboidrato: 0,
      gordura: 100,
      usos: 8,
    },
    {
      id: 8,
      nome: "Aveia em flocos",
      kcal: 394,
      proteina: 13.9,
      carboidrato: 66.6,
      gordura: 8.5,
      usos: 9,
    },
    {
      id: 9,
      nome: "Iogurte natural integral",
      kcal: 61,
      proteina: 3.5,
      carboidrato: 4.7,
      gordura: 3.3,
      usos: 10,
    },
    {
      id: 10,
      nome: "Maçã com casca",
      kcal: 56,
      proteina: 0.3,
      carboidrato: 15.2,
      gordura: 0,
      usos: 11,
    },
    {
      id: 11,
      nome: "Carne bovina patinho grelhado",
      kcal: 219,
      proteina: 35.9,
      carboidrato: 0,
      gordura: 7.3,
      usos: 12,
    },
    {
      id: 12,
      nome: "Arroz branco cozido",
      kcal: 128,
      proteina: 2.5,
      carboidrato: 28.1,
      gordura: 0.2,
      usos: 1,
    },
    {
      id: 13,
      nome: "Feijão preto cozido",
      kcal: 77,
      proteina: 4.5,
      carboidrato: 14,
      gordura: 0.5,
      usos: 2,
    },
    {
      id: 14,
      nome: "Peito de frango grelhado",
      kcal: 159,
      proteina: 32,
      carboidrato: 0,
      gordura: 2.5,
      usos: 3,
    },
    {
      id: 15,
      nome: "Banana prata",
      kcal: 98,
      proteina: 1.3,
      carboidrato: 26,
      gordura: 0.1,
      usos: 4,
    },
    {
      id: 16,
      nome: "Ovo cozido",
      kcal: 155,
      proteina: 13,
      carboidrato: 1.1,
      gordura: 11,
      usos: 5,
    },
    {
      id: 17,
      nome: "Batata-doce cozida",
      kcal: 77,
      proteina: 0.6,
      carboidrato: 18.4,
      gordura: 0.1,
      usos: 6,
    },
    {
      id: 18,
      nome: "Brócolis cozido",
      kcal: 25,
      proteina: 2.1,
      carboidrato: 4.4,
      gordura: 0.5,
      usos: 7,
    },
    {
      id: 19,
      nome: "Azeite de oliva extra virgem",
      kcal: 884,
      proteina: 0,
      carboidrato: 0,
      gordura: 100,
      usos: 8,
    },
    {
      id: 20,
      nome: "Aveia em flocos",
      kcal: 394,
      proteina: 13.9,
      carboidrato: 66.6,
      gordura: 8.5,
      usos: 9,
    },
    {
      id: 21,
      nome: "Iogurte natural integral",
      kcal: 61,
      proteina: 3.5,
      carboidrato: 4.7,
      gordura: 3.3,
      usos: 10,
    },
    {
      id: 22,
      nome: "Maçã com casca",
      kcal: 56,
      proteina: 0.3,
      carboidrato: 15.2,
      gordura: 0,
      usos: 11,
    },
    {
      id: 23,
      nome: "Carne bovina patinho grelhado",
      kcal: 219,
      proteina: 35.9,
      carboidrato: 0,
      gordura: 7.3,
      usos: 12,
    },
    {
      id: 24,
      nome: "Maçã com casca",
      kcal: 56,
      proteina: 0.3,
      carboidrato: 15.2,
      gordura: 0,
      usos: 11,
    },
    {
      id: 25,
      nome: "Carne bovina patinho grelhado",
      kcal: 219,
      proteina: 35.9,
      carboidrato: 0,
      gordura: 7.3,
      usos: 12,
    },
  ];
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.text}>Adicionar alimentos manualmente</Text>
          <Textfield />
          <FrequentFoods alimentos={alimentosTeste} />
          <Pressable style={styles.botao_cancelar} onPress={onClose}>
            <Text style={styles.text_botao_cancel}>Cancelar</Text>
          </Pressable>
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
    alignItems: "center",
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
  //Estilização do texto de cabeçalho
  text: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#1E293B",
    marginTop: 10,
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
    marginTop: 20,
  },
  //Estilização do texto do botão
  text_botao_cancel: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#2e3352",
  },
});
