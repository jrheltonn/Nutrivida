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
    fontSize: 30,
    fontFamily: fonts.semibold,
  },

  description: {
    textAlign: "left",
    fontSize: 19,
    fontFamily: fonts.semibold,
    alignSelf: 'flex-start',
  },

  inputContainer: {
    alignItems: "center",
    gap: 14,
  },

  senhaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#B3B3B3',
    borderRadius: 15,
    paddingHorizontal: 10,
    width: '100%',
    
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

  toggleTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: 40,

    
  }
});