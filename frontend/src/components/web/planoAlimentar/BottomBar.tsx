//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import React from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica os valores de Kcal e de macronutrientes de acordo com os alimentos adicionado no plano alimentar
type infoPlano = {
  kcalPlano: number;
  proPlano: number;
  carbPlano: number;
  gorPlano: number;
};
//Indica os valores de Kcal e de macronutrientes de acordo com o objetivo do paciente
type infoObj = {
  kcalObj: number;
  proObj: number;
  carbObj: number;
  gorObj: number;
};
//--------------------------------------------------COMPONENTE BOTTOMBAR OBJ X PLANO(PLANO ALIMENTAR)---------------------------------------------------------------------
export function BottomBar({
  infoPlano,
  infoObj,
  onSalvar,
  onGerarPdf,
  salvando = false,
}: {
  infoPlano: infoPlano;
  infoObj: infoObj;
  onSalvar: () => void;
  onGerarPdf: () => void;
  salvando?: boolean;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.text_Plano}>Total Diário:</Text>
      <View style={styles.container_macro}>
        <View>
          <Text style={[styles.text_macro, { color: "#64748B" }]}>
            Calorias
          </Text>
          <View style={styles.valorContainer}>
            <Text style={styles.text_kcal}>
              {infoPlano.kcalPlano.toFixed(1)} kcal
            </Text>
            <Text style={styles.text_obj}>
              / {infoObj.kcalObj.toFixed(1)} kcal
            </Text>
          </View>
        </View>
        <AntDesign
          name="line"
          size={28}
          color="#E2E8F0"
          style={{ transform: [{ rotate: "90deg" }] }}
        />
        <View>
          <Text style={[styles.text_macro, { color: "#F43F5E" }]}>
            Proteínas
          </Text>
          <View style={styles.valorContainer}>
            <Text style={styles.text_Plano}>
              {infoPlano.proPlano.toFixed(1)} g
            </Text>
            <Text style={styles.text_obj}>/ {infoObj.proObj.toFixed(1)} g</Text>
          </View>
        </View>
        <AntDesign
          name="line"
          size={28}
          color="#E2E8F0"
          style={{ transform: [{ rotate: "90deg" }] }}
        />
        <View>
          <Text style={[styles.text_macro, { color: "#3B82F6" }]}>
            Carboidrato
          </Text>
          <View style={styles.valorContainer}>
            <Text style={styles.text_Plano}>
              {infoPlano.carbPlano.toFixed(1)} g
            </Text>
            <Text style={styles.text_obj}>
              / {infoObj.carbObj.toFixed(1)} g
            </Text>
          </View>
        </View>
        <AntDesign
          name="line"
          size={28}
          color="#E2E8F0"
          style={{ transform: [{ rotate: "90deg" }] }}
        />
        <View>
          <Text style={[styles.text_macro, { color: "#EAB308" }]}>
            Gorduras
          </Text>
          <View style={styles.valorContainer}>
            <Text style={styles.text_Plano}>
              {infoPlano.gorPlano.toFixed(1)} g
            </Text>
            <Text style={styles.text_obj}>/ {infoObj.gorObj.toFixed(1)} g</Text>
          </View>
        </View>
      </View>
      <View style={styles.acoes}>
        <Pressable
          style={[styles.botao, styles.botaoPdf]}
          onPress={onGerarPdf}
          disabled={salvando}
        >
          <Feather name="download" size={18} color="#047857" />

          <Text style={styles.textoBotaoPdf}>Gerar PDF</Text>
        </Pressable>

        <Pressable
          style={[styles.botao, salvando && { opacity: 0.7 }]}
          onPress={onSalvar}
          disabled={salvando}
        >
          {salvando ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Feather name="check" size={18} color="white" />
          )}

          <Text style={styles.text_botao}>
            {salvando ? "Salvando..." : "Salvar Plano Alimentar"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Container que engloba todas as informações + botão de salvar
  container: {
    height: 82,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    flexDirection: "row",
    alignItems: "center",
    gap: 20,

    backgroundColor: "white",

    width: "100%",
    paddingHorizontal: 35,
    borderTopWidth: 2,
    borderTopColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  //Container que engloba o titulo da informação(kcal ou macronutriente) + valores de plano e objetivo
  container_macro: {
    flex: 1,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    backgroundColor: "white",
  },
  //Estilização do texto de kcal do plano
  text_kcal: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    fontWeight: 800,
    color: "#059669",
  },
  //Container que une o valor do plano com o do objetivo
  valorContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 2,
  },
  //Estilização do texto de valor que tem no plano
  text_Plano: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#1E293B",
  },
  //Estilização do texto de valor dos objetivos
  text_obj: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 500,
    color: "#64748B",
  },
  //Estilização do texto do titulo de cada informação
  text_macro: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
  },
  //Estilização do botão
  botao: {
    minWidth: 190,
    height: 42,
    backgroundColor: "#10B981",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 14,
  },
  acoes: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  botaoPdf: {
    minWidth: 125,
    backgroundColor: "#E0F6EE",
    borderWidth: 1,
    borderColor: "#A2DECA",
  },
  textoBotaoPdf: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#047857",
  },
  //Estilização do texto do botão
  text_botao: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "white",
  },
});
