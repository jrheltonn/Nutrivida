import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { fonts } from "@/styles/fonts";

interface PlanoAlimentarAcoesProps {
  possuiPlano: boolean;
  carregando?: boolean;
  onCriarDieta: () => void;
  onAdaptarPlano: () => void;
}
// Botões da dieta do paciente no prontruario
export function PlanoAlimentarAcoes({
  possuiPlano,
  carregando = false,
  onCriarDieta,
  onAdaptarPlano,
}: PlanoAlimentarAcoesProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.tituloContainer}>
          <Feather name="clipboard" size={22} color="#059669" />

          <View style={styles.textos}>
            <Text style={styles.titulo}>Plano Alimentar</Text>
            <Text style={styles.descricao}>
              Gerencie a prescrição alimentar deste paciente.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.informacoes}>
          <Feather
            name={possuiPlano ? "check-circle" : "info"}
            size={18}
            color={possuiPlano ? "#059669" : "#6B7280"}
          />

          <Text style={styles.textoInformativo}>
            {carregando
              ? "Verificando o último plano..."
              : possuiPlano
                ? "Último plano disponível para adaptação."
                : "Este paciente ainda não possui plano alimentar."}
          </Text>
        </View>

        <View style={styles.botoes}>
          <Pressable
            onPress={onCriarDieta}
            disabled={carregando}
            style={[
              styles.botaoPrimario,
              carregando && styles.botaoDesabilitado,
            ]}
          >
            <Feather name="plus" size={19} color="#FFFFFF" />

            <Text style={styles.textoPrimario}>Criar dieta do zero</Text>
          </Pressable>

          <Pressable
            onPress={onAdaptarPlano}
            disabled={!possuiPlano || carregando}
            style={[
              styles.botaoSecundario,
              (!possuiPlano || carregando) && styles.botaoDesabilitado,
            ]}
          >
            <Feather
              name="edit-3"
              size={18}
              color={!possuiPlano || carregando ? "#9CA3AF" : "#059669"}
            />

            <Text
              style={[
                styles.textoSecundario,
                (!possuiPlano || carregando) && styles.textoDesabilitado,
              ]}
            >
              Adaptar último plano
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "95%",
    alignSelf: "center",
    marginTop: 30,
    padding: 22,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    gap: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  tituloContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  textos: {
    gap: 5,
  },
  titulo: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: "#292929",
  },
  descricao: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: "#707070",
  },
  conteudo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 16,
  },
  informacoes: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
  },
  textoInformativo: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: "#6B7280",
  },
  botoes: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
  },
  botaoPrimario: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 20,
    borderRadius: 9,
    backgroundColor: "#059669",
  },
  textoPrimario: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: "#FFFFFF",
  },
  botaoSecundario: {
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#059669",
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
  },
  textoSecundario: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: "#059669",
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  textoDesabilitado: {
    color: "#9CA3AF",
  },
});
