import { StyleSheet, View, Text, Pressable, Image } from "react-native";
import { fonts } from "@/styles/fonts";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";

interface pacienteProps {
  nomePct: string;
  idadePct: string;
  idPct: string;
  objetivoPct: string;
}

export function HeaderProntuario({
  nomePct,
  idadePct,
  idPct,
  objetivoPct,
}: pacienteProps) {
  return (
    <View style={styles.header}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => router.replace("/nutricionista/layoutbase")}
        accessibilityRole="button"
        accessibilityLabel="Voltar para a home"
      >
        <Ionicons name="arrow-back" size={20} color="333" />
      </Pressable>

      <Image
        source={require("@/assets/images/semfoto.png")}
        style={styles.fotoPaciente}
      />

      <View style={{ flexDirection: "column" }}>
        <Text style={styles.title}>{nomePct}</Text>
        <Text style={styles.description}>
          {idadePct} anos 
        </Text>
      </View>

      <View
        style={{ flexDirection: "row-reverse", marginLeft: "auto", gap: 12 }}
      >
        <Pressable
          style={styles.botaoEditar}
          onPress={() => console.log("teste editar ficha")}
        >
          <Ionicons name="create-outline" size={20} color="333" />
          <Text style={[styles.description, { color: "#000000ff" }]}>
            Editar ficha
          </Text>
        </Pressable>

        <Pressable
          style={styles.botaoEditar}
          onPress={() => {
            router.push({
              pathname: "/nutricionista/gastosEnergeticos",
              params: {
                uuidPaciente: idPct,
              },
            });
          }}
        >
          <Ionicons name="flash-outline" size={20} color="333" />
          <Text style={[styles.description, { color: "#000000ff" }]}>
            Calcular gasto energético
          </Text>
        </Pressable>

        <View style={styles.objetivo}>
          <Text
            style={[
              styles.title,
              {
                fontSize: 16,
                color: "#34d399",
                textAlign: "center",
                paddingTop: 3,
              },
            ]}
          >
            {objetivoPct}
          </Text>
        </View>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  header: {
    width: "100%",
    height: 100,
    borderBottomColor: "#c6c6c6",
    borderBottomWidth: 1.5,
    padding: 30,
    flexDirection: "row",
    backgroundColor: "#ffffffff",
    alignItems: "center",
    gap: 20,
  },

  button: {
    justifyContent: "center",
    alignItems: "center",
    height: 40,
    width: 40,
    borderWidth: 1,
    borderColor: "#c6c6c6",
    borderRadius: 20,
  },

  buttonPressed: {
    backgroundColor: "#eee",
  },

  fotoPaciente: {
    justifyContent: "center",
    alignItems: "center",
    height: 60,
    width: 60,
    borderWidth: 1,
    borderColor: "#c6c6c6",
    borderRadius: 30,
  },

  title: {
    color: "#000000ff",
    fontSize: 20,
    fontFamily: fonts.bold,
    textAlign: "left",
    marginBottom: 5,
  },

  description: {
    color: "#999696ff",
    fontSize: 16,
    fontFamily: fonts.regular,
    fontWeight: "light",
    textAlign: "left",
  },

  botaoEditar: {
    justifyContent: "center",
    alignItems: "flex-end",
    padding: 8,
    height: 40,
    borderWidth: 1,
    borderColor: "#c6c6c6",
    borderRadius: 12,
    flexDirection: "row",
    gap: 7,
  },

  objetivo: {
    justifyContent: "center",
    alignContent: "center",
    height: 40,
    width: 230,
    borderWidth: 1,
    borderColor: "#34d399",
    backgroundColor: "#34d39933",
    borderRadius: 30,
    flexWrap: "wrap",
    padding: 8,
  },
});
