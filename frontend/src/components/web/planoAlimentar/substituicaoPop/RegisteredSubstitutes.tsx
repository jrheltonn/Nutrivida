//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Pressable, StyleSheet } from "react-native";
import React, { useState } from "react";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica o alimento escolhido para ser o substituto. Coloca seu nome e gramas
type Substituto = {
  id: number;
  nome: string;
  gramas: number;
};
//É uma lista de alimentos do tipo substituto
type Props = {
  substitutos: Substituto[];
};
//--------------------------------------------------COMPONENTE QUE AGRUPA SUBSTITUTOS ADICIONADOS(NUTRICIONISTA)---------------------------------------------------------------------
export function RegisteredSubstitutes({ substitutos }: Props) {
  const [aberto, setAberto] = useState(false);
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.header}
        onPress={() => setAberto((estado) => !estado)}
      >
        <View style={styles.headerLeft}>
          <View style={styles.circulo}>
            <Octicons name="arrow-switch" size={18} color="#1fbb7f" />
          </View>
          <Text style={styles.text}>
            {substitutos.length} Substitutos cadastrados
          </Text>
        </View>
        <MaterialIcons
          name={aberto ? "keyboard-arrow-up" : "keyboard-arrow-down"}
          size={20}
          color="#475569"
        />
      </Pressable>
      {aberto && (
        <View style={styles.lista}>
          {substitutos.map((substituto) => (
            <View key={substituto.id} style={styles.tag}>
              <Text style={styles.tagText}>
                {substituto.nome} {substituto.gramas}g
              </Text>

              <Pressable>
                <MaterialIcons name="close" size={14} color="#64748B" />
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Container que agrupa os alimentos substitutos
  container: {
    backgroundColor: "#ECFDF5",
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  //Circulo que engloba o icon
  circulo: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#d7fbed",
    borderRadius: "100%",
  },
  //Container que contem o circulo com imagem+texto e botão de expandir
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  //Container que contem o circulo com imagem+texto
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  //Estilização do texto
  text: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#1E293B",
  },
  //Lista que engloba as tags dos alimentos substitutos
  lista: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  //tag
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#F0FDFA",
    borderWidth: 1,
    borderColor: "#A7F3D0",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  //Estilização do texto da tag
  tagText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    fontWeight: 500,
    color: "black",
  },
});
