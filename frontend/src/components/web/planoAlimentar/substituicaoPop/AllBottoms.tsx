import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useState } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { CheckBottom } from "./CheckBottom";
import EvilIcons from "@expo/vector-icons/EvilIcons";

export function AllBottoms() {
  const [carboidratoAtivo, setCarboidratoAtivo] = useState(false);
  const [proteinaAtiva, setProteinaAtiva] = useState(false);
  const [gorduraAtiva, setGorduraAtiva] = useState(false);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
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
        <Pressable style={styles.botao_search}>
          <EvilIcons name="search" size={26} color="white" />
          <Text style={styles.text_search}>Buscar alimentos</Text>
        </Pressable>
        <Pressable style={styles.botao_manual}>
          <EvilIcons name="search" size={26} color="#03ba7f" />
          <Text style={styles.search_manual}>Buscar manualmente</Text>
        </Pressable>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    paddingHorizontal: 32,
  },
  container_bottom: {
    gap: 15,
    flexDirection: "row",
    marginTop: 10,
  },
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
  text: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#1E293B",
  },
  text_search: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#FFFFFF",
  },
  search_manual: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#03ba7f",
  },
});
