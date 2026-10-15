//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, Image } from "react-native";
import React from "react";
import Entypo from "@expo/vector-icons/Entypo";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";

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
//Indica que o alimento ou null
type Props = {
  alimento: Alimentoref | null;
};
//--------------------------------------------------COMPONENTE INDICA O ALIMENTO QUE QUEREMOS SUBSTITUIR(NUTRICIONISTA)---------------------------------------------------------------------
export function FoodSelect({ alimento }: Props) {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.conteiner}>
      <Text style={styles.titulo}>Alimento Selecionado</Text>
      <View style={styles.conteiner_simples}>
        <View style={styles.conteiner_circulo}>
          <Image
            source={require("../../../../../assets/images/diet.png")}
            style={{
              width: 50,
              height: 50,
            }}
          />
        </View>
        <View style={styles.conteiner_info}>
          {/*Aqui vai ser uma única linha contendo o nome do alimento*/}
          <Text style={styles.text_nome}>{alimento?.nome}</Text>
          {/*Aqui vai ser uma única linha abaixo do nome do alimento*/}
          <Text style={styles.text_subtitulo}>Base para substituição</Text>
          <View style={styles.conteiner_nutrientes}>
            <View style={styles.conteiner_dados}>
              <Image
                source={require("../../../../../assets/images/flame.png")}
                style={{
                  width: 12,
                  height: 12,
                }}
              />
              <Text style={styles.text_kcal}>{alimento?.kcal} kcal</Text>
            </View>
            <View style={styles.conteiner_dados}>
              <View style={[styles.ponto, styles.pontoProteina]} />
              <Text style={styles.text_macro}>P: {alimento?.proteina}g</Text>
            </View>
            <View style={styles.conteiner_dados}>
              <View style={[styles.ponto, styles.pontoCarboidrato]} />
              <Text style={styles.text_macro}>C: {alimento?.carb}g</Text>
            </View>
            <View style={styles.conteiner_dados}>
              <View style={[styles.ponto, styles.pontoGordura]} />
              <Text style={styles.text_macro}>G: {alimento?.gordura}g</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Conteiner que engloba todos os elementos
  conteiner: {
    backgroundColor: "#f4faf8",
    borderColor: "#c2cac7",
    borderWidth: 1,
    width: 752,
    height: 150,
    marginLeft: 32,
    borderRadius: 10,
  },
  //Circulo que engloba a imagem
  conteiner_circulo: {
    marginTop: 10,
    width: 90,
    height: 90,
    borderRadius: "100%",
    backgroundColor: "#d6f2e8",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 20,
  },
  //Container que engloba o nome do alimento,kcal e macronutrientes
  conteiner_info: {
    marginTop: 20,
    marginLeft: 20,
  },
  //Container para deixar tudo na mesma linha
  conteiner_simples: {
    flexDirection: "row",
  },
  //Container que engloba as informações nutricionais do alimento
  conteiner_dados: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 5,
    borderRadius: 10,
    borderColor: "#c7dfd8",
    borderWidth: 2,
    minWidth: 80,
    height: 30,
  },
  //Engloba todos os containers de dados
  conteiner_nutrientes: {
    marginTop: 8,
    gap: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  //Elemento visual ao lado das macro
  ponto: {
    width: 9,
    height: 9,
    borderRadius: "100%",
  },
  //Variação de cor do ponto
  pontoProteina: {
    backgroundColor: "#F43F5E",
  },
  //Variação de cor do ponto
  pontoCarboidrato: {
    backgroundColor: "#3B82F6",
  },
  //Variação de cor do ponto
  pontoGordura: {
    backgroundColor: "#EAB308",
  },
  //Estilização do título
  titulo: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    fontWeight: 600,
    color: "#1E293B",
    marginTop: 15,
    marginLeft: 20,
  },
  //Estilização do nome do alimento
  text_nome: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    fontWeight: 700,
    color: "#1E293B",
  },
  //Estilização do subtítulo
  text_subtitulo: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 500,
    color: "#babfc7",
    marginTop: 2,
  },
  //Estilização do texto de kcal
  text_kcal: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#37b985",
  },
  //Estilização do texto de macros
  text_macro: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 400,
    color: "#64748B",
  },
  //Estilização do texto da unidade
  unidade: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#64748B",
    marginLeft: 2,
  },
});
