//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { BottomBar } from "@/components/web/planoAlimentar/BottomBar";
import { FoodBank } from "@/components/web/planoAlimentar/FoodBank";
import {
  MealBank,
  MealBankRef,
} from "@/components/web/planoAlimentar/MealBank";
import { PageHeader } from "@/components/web/planoAlimentar/PageHeader";
import React, { useRef, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { View, StyleSheet } from "react-native";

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
export function PlanoAlimentar() {
  const { pacienteId, nome, objetivo, modo } = useLocalSearchParams<{
    pacienteId: string;
    nome: string;
    objetivo: string;
    modo: "novo" | "adaptar";
  }>();
  //Ref permite acessar alguma coisa diretamente
  //Essa ref terá acesso a essa função de adicionar
  const mealBankRef = useRef<MealBankRef>(null);
  const [salvando, setSalvando] = useState(false);

  function adicionarAlimento(alimento: Alimentoref) {
    //Conecta a referencia, vê se não é null e executa a função
    mealBankRef.current?.adicionarAlimento(alimento);
  }
  //Passa a função de salvar plano alimentar para o componente BottomBar, que será chamado quando o botão for pressionado
  async function salvarPlano() {
    if (salvando || !mealBankRef.current) return;
    setSalvando(true);
    try {
      await mealBankRef.current.salvarPlanoAlimentar();
    } finally {
      setSalvando(false);
    }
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
      <PageHeader
        nome={nome ?? "Paciente"}
        objetivo={objetivo ?? "Não informado"}
      />
      <View style={styles.meu_container}>
        <FoodBank adicionarAlimento={adicionarAlimento} />
        <MealBank
          key={`${pacienteId}-${modo}`}
          ref={mealBankRef}
          pacienteId={pacienteId}
          nomePaciente={nome}
          modo={modo ?? "novo"}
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
        salvando={salvando}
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
