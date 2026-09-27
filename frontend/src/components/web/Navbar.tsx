//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Pressable, Image, StyleSheet } from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Feather from "@expo/vector-icons/Feather";
import Octicons from "@expo/vector-icons/Octicons";
//--------------------------------------------------COMPONENTE NAVBAR WEB(NUTRICIONISTA)---------------------------------------------------------------------
export function Navbar() {
  return (
    <>
      <View style={styles.navbar}>
        <Superior />
        <Inferior />
      </View>
    </>
  );
}

function Superior() {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.quadrado_logo}>
          <Ionicons name="leaf-outline" size={24} color="white" />
        </View>
        <MaterialCommunityIcons name="grid" size={24} color="#6b7280" />
        <FontAwesome6 name="calendar" size={24} color="#6b7280" />
        <View style={styles.quadrado_ativo}>
          <Image
           source={require("../../../assets/images/fork-and-knife.png")}
            style={{
              width: 24,
              height: 24,
            }}
          />
        </View>
        <Feather name="message-circle" size={24} color="#6b7280" />
      </View>
    </>
  );
}
function Inferior() {
  return (
    <View style={styles.container}>
      <Octicons name="gear" size={24} color="#6b7280" />
      <MaterialCommunityIcons name="logout" size={24} color="#6b7280" />
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------

const styles = StyleSheet.create({
  //Barra completa vertical
  navbar: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    alignItems: "center",
    gap: 380,
    backgroundColor: "#F8FAFC",
    borderRightWidth: 2,
    borderRightColor: "#E5E7EB",
  },
  //Representa o container superior e inferior
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 28,
  },
  //Quadrado verde escuro com a logo do app
  quadrado_logo: {
    width: 40,
    height: 40,
    backgroundColor: "#10b981",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  //Quadrado para indicar em qual seção o nutricionista está
  quadrado_ativo: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(16,185,129,0.12)",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});