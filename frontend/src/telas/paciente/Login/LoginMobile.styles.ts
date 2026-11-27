import { StyleSheet } from "react-native";
import { fonts } from "../../../styles/fonts";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  topImage: {
    width: "100%",
    height: 260,
    resizeMode: "cover",
  },

  scroll: {
    flex: 1,
    marginTop: -30,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
    paddingTop: 0,
    gap: 25,
  },

  logo: {
    height: 40,
    resizeMode: "contain",
    alignSelf: "center",
  },

  textContainer: {
    alignItems: "center",
    gap: 14,
  },

  title: {
    textAlign: "center",
    fontSize: 36,
    fontFamily: fonts.semibold,
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    fontFamily: fonts.regular,
  },

  subtitleStrong: {
    fontFamily: fonts.semibold,
  },

  inputContainer: {
    alignItems: "center",
    gap: 14,
  },

  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#B3B3B3",
    borderRadius: 15,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: fonts.regular,
    backgroundColor: "#ffffff",
  },

  optionsRow: {
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  checkbox: {
    borderColor: "#000000",
    borderWidth: 2,
  },

  rememberText: {
    fontSize: 14,
    color: "#000000",
    fontFamily: fonts.medium,
  },

  forgotText: {
    fontSize: 14,
    color: "#10B981",
    fontFamily: fonts.medium,
  },

  button: {
    width: "100%",
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: fonts.semibold,
  },

  senhaContainer: {
    width: "100%",
    position: "relative",
    justifyContent: "center",
  },

  senhaInput: {
    paddingRight: 44,
  },

  olhoBotao: {
    position: "absolute",
    right: 12,
    height: "100%",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
});