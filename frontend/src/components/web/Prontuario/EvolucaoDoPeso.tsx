import {
  StyleSheet,
  View,
  Text,
  Pressable,
  Image,
  ScrollView,
} from "react-native";
import { fonts } from "@/styles/fonts";
import type { RegistroPeso } from "@/types/paciente";
import GraficoLinhaProntuario from "./GraficoLinhaProntuario";

interface PesoProps {
  pesos: RegistroPeso[];
}

export default function EvolucaoDoPeso({ pesos }: PesoProps) {
  if (pesos.length === 0) {
    return (
      <View style={styles.container}>
        <View style={{ flexDirection: "row" }}>
          <Text style={styles.title}>Evolução do Peso</Text>
        </View>
        <Text style={styles.description}>Sem medições registradas.</Text>
      </View>
    );
  }

  const maisRecente = pesos.reduce(
    (latest, log) => (log.data > latest.data ? log : latest),
    pesos[0],
  );

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row" }}>
        <Text style={styles.title}>Evolução do Peso</Text>
        <Text style={styles.peso}>{maisRecente.peso} Kg</Text>
      </View>

      <View
        style={{
          padding: 5,
          alignContent: "center",
          width: "97%",
          height: "93%",
          marginTop: 10,
          paddingBottom: 15,
        }}
      >
        <GraficoLinhaProntuario logs={pesos} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#c6c6c6",
    backgroundColor: "#ffffffff",
    width: "95%",
    height: 400,
    borderRadius: 18,
    alignSelf: "center",
    marginTop: 40,
    padding: 20,
  },

  title: {
    fontSize: 18,
    fontFamily: fonts.semibold,
  },

  description: {
    fontSize: 17,
    color: "#707070",
    fontFamily: fonts.regular,
    marginTop: 5,
  },

  peso: {
    fontSize: 25,
    fontFamily: fonts.bold,
    color: "#059669",
    marginLeft: "auto",
    marginRight: 20,
  },
});
