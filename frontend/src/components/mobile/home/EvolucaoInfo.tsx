import { StyleSheet, View, Text, Pressable, Image } from "react-native";
import { fonts } from "@/styles/fonts";
import { Ionicons } from "@expo/vector-icons";
import GraficoLinha from "./GraficoLinha";
import type { RegistroPeso } from "@/types/paciente";

interface PesoProps {
    pesos: RegistroPeso[];
}

export default function EvolucaoInfo({ pesos }: PesoProps) {
  if (pesos.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Sua evolução</Text>
        <Text style={styles.description}>Sem medições registradas</Text>
      </View>
    );
  }

  const ordenados = [...pesos].sort((a, b) => a.data.localeCompare(b.data));
  const maisRecente = ordenados[ordenados.length - 1];

  const limite30Dias = new Date();
  limite30Dias.setDate(limite30Dias.getDate() - 30);
  const limiteISO = limite30Dias.toISOString().slice(0, 10);

  // primeiro registro dentro da janela de 30 dias (ou o mais antigo disponível)
  const referencia =
    ordenados.find((p) => p.data >= limiteISO) ?? ordenados[0];

  const delta = maisRecente.peso - referencia.peso;
  const deltaTexto = `${delta > 0 ? "+" : ""}${delta.toFixed(1)} kg`;

  return (
    <View style={styles.container}>
      {/* ... */}
      <Text style={[styles.title, { marginLeft: 3 }]}>{maisRecente.peso} kg</Text>

      <View style={{ flexDirection: "row", marginTop: 3 }}>
        <Ionicons
          name={delta <= 0 ? "arrow-down" : "arrow-up"}
          size={15}
          color={delta <= 0 ? "#4b9256" : "#B91C1C"}
          style={{ marginRight: 5 }}
        />
        <Text style={[styles.title, { color: delta <= 0 ? "#4b9256" : "#B91C1C", fontSize: 11 }]}>
          {deltaTexto}
        </Text>
      </View>

      <Text style={[styles.description, { alignSelf: "baseline" }]}>
        nos últimos 30 dias
      </Text>

      <GraficoLinha logs={ordenados} />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        width: '47%',
        height: 190,
        flexDirection: 'column',
        borderWidth: 2,
        borderColor: '#e6e6e6',
        borderRadius: 18,
        backgroundColor: '#fff',
        padding: 8,
        alignSelf: 'center',
        marginHorizontal: 'auto',
        marginBottom: 10,
        
    },
    
    title: {
        color: '#1b4332',
        fontSize: 14,
        fontWeight: 900,
        fontFamily: fonts.regular,
        textAlign: 'left',
    },

    description: {
        color: '#686363',
        fontSize: 9,
        fontWeight: 'medium',
        fontFamily: fonts.regular,
        alignSelf: 'center',
    },

    icone: {
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: '#E0F5E3',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 5,
        marginTop: 10
    },

});
