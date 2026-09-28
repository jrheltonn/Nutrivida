//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { Navbar } from "@/components/web/Navbar";
import { BottomBar } from "@/components/web/planoAlimentar/BottomBar";
import { FoodBank } from "@/components/web/planoAlimentar/FoodBank";
import { MealBank } from "@/components/web/planoAlimentar/MealBank";
import { PageHeader } from "@/components/web/planoAlimentar/PageHeader";
import { View, StyleSheet } from "react-native";

//--------------------------------------------------PÁGINA CONSTRUTOR DE REFEIÇÕES(NUTRICIONISTA)---------------------------------------------------------------------
export function PlanoAlimentar() {
  const planoTeste = {
    kcalPlano: 1420,
    proPlano: 95,
    carbPlano: 160,
    gorPlano: 48,
  };

  const objetivoTeste = {
    kcalObj: 1800,
    proObj: 120,
    carbObj: 200,
    gorObj: 60,
  };
  return (
    <>
      <PageHeader nome="Mariana de Souza Oliveira" objetivo="Hipertrofia" />
      <View style={styles.meu_container}>
        <FoodBank />
        <MealBank />
      </View>
      <BottomBar infoObj={objetivoTeste} infoPlano={planoTeste} />
      <Navbar page="dieta" pacienteSelecionado={true} />
    </>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  meu_container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    flexDirection: "row",
    gap: 200,
  },
});
