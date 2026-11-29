import { StyleSheet } from "react-native";
import { fonts } from "../../../styles/fonts";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#ffffff",
  },

  imageSide: {
    flex: 1,
    height: "100%",
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
 
  errorText: {
  color: "#DC2626",
  fontSize: 14,
  marginBottom: 12,
  textAlign: "center",
},

  formSide: {
    width: 580,
    maxWidth: "100%",
    height: "100%",
    backgroundColor: "#ffffff",
    justifyContent: "center",
    paddingHorizontal: 48,
  },

  textContainer: {
    width: "100%",
    gap: 22,
  },

  title: {
    textAlign: "center",
    fontSize: 32,
    fontFamily: fonts.extrabold,
    marginBottom: 8,
  },

  loginGroup: {
    width: "100%",
    gap: 8,
  },

  field: {
    width: "100%",
    gap: 12,
  },

  fieldGroup: {
    width: "100%",
    gap: 5,
  },

  label: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: "#000000",
  },

  input: {
    width: "100%",
    height: 42,
    borderWidth: 1,
    borderColor: "#B3B3B3",
    borderRadius: 7,
    paddingHorizontal: 14,
    fontSize: 14,
    fontFamily: fonts.regular,
    backgroundColor: "#ffffff",
    outlineColor: "#10B981",
  },

  senhaContainer: {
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
  },

  forgotLink: {
    alignSelf: "flex-end",
  },

  forgotText: {
    fontSize: 14,
    color: "#10B981",
    fontFamily: fonts.medium,
  },

  button: {
    width: "100%",
    height: 44,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: fonts.semibold,
  },

  registerButton: {
    marginTop: 8,
  },

  outlineButton: {
    width: "100%",
    height: 44,
    borderRadius: 7,
    padding: 2,
  },

  outlineInner: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },

  gradientText: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    backgroundImage: "linear-gradient(90deg, #10B981, #059669)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "transparent",
  } as any,

  footerLinks: {
    position: "absolute",
    bottom: 24,
    left: 48,
    right: 48,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },

  footerText: {
    fontSize: 13,
    color: "#10B981",
    fontFamily: fonts.medium,
    textDecorationLine: "underline",
  },
});