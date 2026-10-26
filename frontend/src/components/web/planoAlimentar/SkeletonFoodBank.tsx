//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, StyleSheet, Animated } from "react-native";
import React, { useEffect, useRef } from "react";

//--------------------------------------------------COMPONENTE SKELETON DO FOOD BANK ---------------------------------------------------------------------
export function SkeletonFoodBank() {
  //Cria um valor númerico animavel com 40% de opacidade
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    //Repete a sequencia infinitamente
    Animated.loop(
      //Executa as animações uma atrás da outra
      Animated.sequence([
        //Anima o valor de 0.4 até 1 em 700ms e de 1 para 0.4 em 700ms
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <View style={styles.lista}>
      {[1, 2, 3, 4, 5, 6, 7].map((item) => (
        <View key={item} style={styles.linha}>
          <Animated.View style={[styles.tituloSkeleton, { opacity }]} />

          <View style={styles.nutrientes}>
            <Animated.View style={[styles.kcalSkeleton, { opacity }]} />

            <Animated.View style={[styles.infoSkeleton, { opacity }]} />

            <Animated.View style={[styles.infoSkeleton, { opacity }]} />

            <Animated.View style={[styles.infoSkeleton, { opacity }]} />
          </View>
        </View>
      ))}
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Container que agrupa todos os elementos, nossa tabela
  lista: {
    width: 640,
    marginTop: 10,

    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,

    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },
  //Container que agrupa todos os elementos da linha
  linha: {
    height: 68,
    paddingHorizontal: 18,
    paddingVertical: 14,

    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  //Caixa do titulo do alimento
  tituloSkeleton: {
    width: 190,
    height: 16,

    borderRadius: 6,
    backgroundColor: "#E5E7EB",

    marginBottom: 15,
  },
  //Container que agrupa as informações nutricionais
  nutrientes: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  //Caixa para as calorias
  kcalSkeleton: {
    width: 65,
    height: 13,

    borderRadius: 5,
    backgroundColor: "#E5E7EB",
  },
  //Caixa para as macros
  infoSkeleton: {
    width: 55,
    height: 13,

    borderRadius: 5,
    backgroundColor: "#E5E7EB",
  },
});
