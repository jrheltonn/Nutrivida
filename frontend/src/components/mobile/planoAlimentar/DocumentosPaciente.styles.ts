import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    marginBottom: 30,
    paddingTop: 22,
    borderTopWidth: 1.5,
    borderTopColor: "#C7C7C7",
    gap: 12,
  },

  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  titulo: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    color: "#171717",
  },

  quantidade: {
    fontSize: 12,
    color: "#737373",
  },

  descricao: {
    fontSize: 14,
    color: "#686363",
    lineHeight: 20,
  },

  lista: {
    gap: 10,
  },

  documento: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FBF9",
    borderWidth: 1,
    borderColor: "#DFE8E1",
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },

  iconeContainer: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#D5F1DB",
    alignItems: "center",
    justifyContent: "center",
  },

  informacoes: {
    flex: 1,
    gap: 5,
  },

  nomeDocumento: {
    fontSize: 14,
    fontWeight: "500",
    color: "#283D34",
  },

  dataDocumento: {
    fontSize: 12,
    color: "#737D77",
  },

  botaoDownload: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  containerVazio: {
    backgroundColor: "#F5F9F6",
    borderRadius: 14,
    alignItems: "center",
    padding: 24,
    gap: 10,
  },

  tituloVazio: {
    fontSize: 15,
    fontWeight: "600",
    color: "#47594E",
    textAlign: "center",
  },

  descricaoVazio: {
    fontSize: 13,
    color: "#737373",
    textAlign: "center",
    lineHeight: 20,
  },

  erro: {
    color: "#B00020",
    fontSize: 14,
    marginVertical: 8,
  },
});
