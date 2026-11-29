//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import { SectionHeaderFoodB } from "./SectionHeaderFoodB";
import { Textfield } from "./Textfield";
import { FrequentFoods } from "./FrequentFoods";
import { buscarAlimentosEmLotes } from "@/services/alimentos";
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
        await buscarAlimentosEmLotes((lote) => {
          const alimentosFormatados = lote.map((alimento) => ({
            id: alimento.id_alimento,
            nome: alimento.descricao,
            kcal: alimento.energia_kcal,
            proteina: alimento.proteina_g,
            carb: alimento.carboidratos_g,
            gordura: alimento.lipidios_g,
          }));
          setAlimentos((atuais) => [...atuais, ...alimentosFormatados]);
          setCarregando(false);
        });
      } catch (erro) {
        console.error("Erro ao carregar alimentos:", erro);
      } finally {
        setCarregando(false);
      }
    }
    carregarAlimentos();
  }, []);
  //Filtrando os alimentos pela barra de pesquisa
  const alimentosFiltrados = alimentos.filter((alimento) =>
    alimento.nome.split(",")[0].toLowerCase().includes(texto.toLowerCase()),
  );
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
