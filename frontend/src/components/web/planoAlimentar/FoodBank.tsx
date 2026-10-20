//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { SectionHeaderFoodB } from "./SectionHeaderFoodB";
import { Textfield } from "./Textfield";
import { FrequentFoods } from "./FrequentFoods";
import { buscarAlimentos } from "@/services/alimentos";
import { SkeletonFoodBank } from "./SkeletonFoodBank";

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
//--------------------------------------------------COMPONENTE FOOD BANK COMPLETO---------------------------------------------------------------------
export function FoodBank({
  adicionarAlimento,
}: {
  adicionarAlimento: (alimento: Alimentoref) => void;
}) {
  const [alimentos, setAlimentos] = useState<Alimentoref[]>([]);
  const [carregando, setCarregando] = useState(true); //Para saber se esta carregando o bd
  const [texto, setTexto] = useState(""); //Texto digitado no textFiled
  useEffect(() => {
    async function carregarAlimentos() {
      try {
        //Ativa o carregamento - skeleton aparece
        setCarregando(true);
        //Pega os alimentos do bd usando o service
        const dados = await buscarAlimentos();
        //Espera 2 seg para mostrar o bd carregado
        await new Promise((resolve) => setTimeout(resolve, 2000));
        //Formata a lista de alimentos(bd) do jeito que a gente quer
        const alimentosFormatados = dados.map((alimento) => ({
          id: alimento.id_alimento,
          nome: alimento.descricao,
          kcal: alimento.energia_kcal,
          proteina: alimento.proteina_g,
          carb: alimento.carboidratos_g,
          gordura: alimento.lipidios_g,
        }));
        //Guarda a lista de alimentos formatados
        setAlimentos(alimentosFormatados);
      } catch (erro) {
        console.error("Erro ao carregar alimentos:", erro);
      } finally {
        //Termina o carregamento
        setCarregando(false);
      }
    }
    carregarAlimentos();
  }, []);
  //Filtrando os alimentos pela barra de pesquisa
  const alimentosFiltrados = alimentos.filter((alimento) =>
    alimento.nome.split(",")[0].toLowerCase().includes(texto.toLowerCase()),
  );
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
      <Textfield texto={texto} setTexto={setTexto} />
      {carregando ? (
        <SkeletonFoodBank />
      ) : (
        <FrequentFoods
          alimentos={alimentosFiltrados}
          adicionarAlimento={adicionarAlimento}
        />
      )}
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Utilizado no View que engloba o título e o subtitulo
  container: {
    paddingHorizontal: 64,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "#F5F5F5",
    width: 640,
  },
});
