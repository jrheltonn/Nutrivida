import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  container: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    gap: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },

  fechar: {
    position: "absolute",
    top: 14,
    right: 14,
    padding: 5,
  },

  iconeContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "700",
    color: "#24352E",
    textAlign: "center",
  },

  mensagem: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 23,
  },

  botoes: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
    marginTop: 8,
  },

  botaoCancelar: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  textoCancelar: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "600",
  },

  botaoPrincipal: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  textoPrincipal: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
});
