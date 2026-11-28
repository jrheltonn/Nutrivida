//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { BottomBar } from "@/components/web/planoAlimentar/BottomBar";
import { FoodBank } from "@/components/web/planoAlimentar/FoodBank";
import {
  MealBank,
  MealBankRef,
} from "@/components/web/planoAlimentar/MealBank";
import { PageHeader } from "@/components/web/planoAlimentar/PageHeader";
import React, { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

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
//--------------------------------------------------PÁGINA CONSTRUTOR DE REFEIÇÕES(NUTRICIONISTA)---------------------------------------------------------------------
type Props = {
  pacienteId: string;
  nome: string;
  objetivo: string;
};

export function PlanoAlimentar({ pacienteId, nome, objetivo }: Props) {
  //Ref permite acessar alguma coisa diretamente
  //Essa ref terá acesso a essa função de adicionar
  const mealBankRef = useRef<MealBankRef>(null);

  function adicionarAlimento(alimento: Alimentoref) {
    //Conecta a referencia, vê se não é null e executa a função
    mealBankRef.current?.adicionarAlimento(alimento);
  }
  //Passa a função de salvar plano alimentar para o componente BottomBar, que será chamado quando o botão for pressionado
  function salvarPlano() {
    mealBankRef.current?.salvarPlanoAlimentar();
  }
  function gerarPdf() {
    mealBankRef.current?.gerarPdfPlanoAlimentar();
  }
  const [totalDiario, setTotalDiario] = useState({
    kcal: 0,
    proteina: 0,
    carb: 0,
    gordura: 0,
  });

  const objetivoTeste = {
    kcalObj: 1800,
    proObj: 120,
    carbObj: 200,
    gorObj: 60,
  };

  return (
    <>
      <PageHeader nome={nome} objetivo={objetivo} />
      <View style={styles.meu_container}>
        <FoodBank adicionarAlimento={adicionarAlimento} />
        <MealBank
          key={pacienteId}
          ref={mealBankRef}
          pacienteId={pacienteId}
          onTotalDiario={setTotalDiario}
        />
      </View>
      <BottomBar
        infoObj={objetivoTeste}
        infoPlano={{
          kcalPlano: totalDiario.kcal,
          proPlano: totalDiario.proteina,
          carbPlano: totalDiario.carb,
          gorPlano: totalDiario.gordura,
        }}
        onSalvar={salvarPlano}
        onGerarPdf={gerarPdf}
      />
    </>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  meu_container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    flexDirection: "row",
    gap: 100,
  },
});
