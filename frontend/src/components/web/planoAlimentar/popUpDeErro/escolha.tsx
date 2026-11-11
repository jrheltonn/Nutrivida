import { View, Text, Modal, StyleSheet, Pressable } from "react-native";
import React from "react";
import Feather from "@expo/vector-icons/Feather";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica se o modal está visivel,função para fechar o pop up e qual alimento estamos nos referindo
type Props = {
  visible: boolean;
  message: string;
  onClose: () => void;
  onConfirm: () => void;
};
export function Escolha({ visible, message, onClose, onConfirm }: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.circulo}>
            <Feather name="alert-triangle" size={30} color="#ed8e04" />
          </View>
          <Text style={styles.titulo}>Substituir dieta?</Text>
          <Text style={styles.text}>{message}</Text>
          <View style={styles.containerBotoes}>
            <Pressable style={styles.botao_cancelar} onPress={onClose}>
              <Text style={styles.text_botao_cancelar}>Cancelar</Text>
            </Pressable>
            <Pressable style={styles.botao} onPress={onConfirm}>
              <Text style={styles.text_botao}>Substituir</Text>
            </Pressable>
          </View>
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
    width: "85%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    gap: 20,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  containerBotoes: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  //Circulo com sinal de alerta
  circulo: {
    width: 70,
    height: 70,
    borderRadius: "100%",
    backgroundColor: "#feecce",
    alignItems: "center",
    justifyContent: "center",
  },
  //estilo do texto
  text: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    fontWeight: 500,
    color: "#858f9f",
    textAlign: "center",
    lineHeight: 24,
  },
  text_botao: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "white",
  },
  text_botao_cancelar: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#bfc2c8",
  },
  titulo: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#1E293B",
  },
  //Estilo do botão
  botao: {
    width: "100%",
    height: 48,
    borderRadius: 10,
    backgroundColor: "#12ba82",
    justifyContent: "center",
    alignItems: "center",
  },
  //Estilo do botão cancelar
  botao_cancelar: {
    width: "100%",
    height: 48,
    borderRadius: 10,
    borderColor: "#bfc2c8",
    borderWidth: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
});
