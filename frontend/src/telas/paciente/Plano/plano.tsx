import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "@/components/mobile/Navbarmob";
import { fetchAutenticado, obterToken } from "@/services/autenticacao";

export default function PlanoPaciente() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Plano alimentar</Text>
        <Text style={styles.description}>
          Seu plano alimentar ainda não está disponível.
        </Text>
      </View>
      <Navbar activeTab="Plano" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  title: {
    color: "#000000",
    fontSize: 24,
    fontWeight: "bold",
  },
  description: {
    marginTop: 8,
    color: "#686363",
    fontSize: 14,
  },
});