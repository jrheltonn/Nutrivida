import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { SectionHeaderFoodB } from "./SectionHeaderFoodB";
import { Textfield } from "./Textfield";

export function FoodBank() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <SectionHeaderFoodB />
      <Textfield />
    </View>
  );
}
const styles = StyleSheet.create({
  //Utilizado no View que engloba o título e o subtitulo
  container: {
    paddingHorizontal: 120,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "#F5F5F5",
  },
});
