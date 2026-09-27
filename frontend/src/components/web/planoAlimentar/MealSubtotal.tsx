//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ImageSourcePropType,
} from "react-native";
import React from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//O tipo subtotal é usado indicar kcal + macronutrientes de uma refeição
type subtotal = {
  kcal: number;
  proteina: number;
  carb: number;
  gordura: number;
};
//--------------------------------------------------COMPONENTE SUBTOTAL DE NUTRIENTES EM CADA REFEIÇÃO(NUTRICIONISTA)---------------------------------------------------------------------
export function MealSubtotal({ kcal, proteina, carb, gordura }: subtotal) {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.conteiner}>
      <Text style={styles.subtotal}>Subtotal da Refeição</Text>
      <View style={styles.conteiner_kcal}>
        <Text style={styles.text_kcal}>{kcal} kcal</Text>
        <AntDesign
          name="line"
          size={10}
          color="#84878c"
          style={{ transform: [{ rotate: "90deg" }] }}
        />
        <View style={styles.conteiner_macro}>
          <View style={styles.conteiner_nutri}>
            <Text style={styles.text_macro}>P:</Text>
            <Text style={styles.text_g}>{proteina}g</Text>
          </View>
          <View style={styles.conteiner_nutri}>
            <Text style={styles.text_macro}>C:</Text>
            <Text style={styles.text_g}>{carb}g</Text>
          </View>
          <View style={styles.conteiner_nutri}>
            <Text style={styles.text_macro}>G:</Text>
            <Text style={styles.text_g}>{gordura}g</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  conteiner: {
    width: 640,
    height: 50,
    backgroundColor: "#EFF1F3",
    flexDirection: "row",
    alignItems: "center",
    borderBottomEndRadius: 12,
    borderBottomStartRadius: 12,
    gap: 210,
  },
  conteiner_nutri: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  conteiner_kcal: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  conteiner_macro: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  subtotal: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#64748B",
    marginLeft: 20,
  },
  text_kcal: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#059669",
  },
  text_g: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#000000",
  },
  text_macro: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 500,
    color: "#1E293B",
  },
});
