import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "@/components/mobile/Navbarmob";
import { fetchAutenticado, obterToken } from "@/services/autenticacao";
import { useEffect } from "react";
import { API_URL } from "@/config/api";

export default function MensagensPaciente() {
  useEffect(() => {
    const controller = new AbortController();
    const timeoutid = setTimeout(() => controller.abort(), 5000);

    fetchAutenticado(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erro na requisiÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o");
        }
        const texto = response.text();
        console.log("Resposta do backend:", texto);
      })
      .catch((error) => {
        if(error.name === "AbortError" && error instanceof Error) {
          console.error("Erro: A requisiÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o demorou mais de 5 segundos e foi abortada.");
        } else {
          console.error("Erro ao fazer a requisiÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o:", error);
        }
      })
      .finally(() => {
        clearTimeout(timeoutid);
      });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Mensagens</Text>
        <Text style={styles.description}>VocÃƒÆ’Ã‚Âª ainda nÃƒÆ’Ã‚Â£o tem mensagens.</Text>
      </View>
      <Navbar activeTab="Mensagens" />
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