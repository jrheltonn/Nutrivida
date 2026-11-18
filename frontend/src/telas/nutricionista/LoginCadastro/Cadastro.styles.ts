import { StyleSheet } from "react-native";
import { fonts } from "../../../styles/fonts";

export const selectStyles = {
  control: (base: any, state: any) => ({
    ...base,
    minHeight: 42,
    height: 42,
    borderRadius: 7,
    borderColor: state.isFocused ? "#10B981" : "#B3B3B3",
    backgroundColor: "#ffffff",
    boxShadow: "none",
    fontSize: 14,
    fontFamily: fonts.regular,
    cursor: "pointer",
    "&:hover": {
      borderColor: state.isFocused ? "#10B981" : "#B3B3B3",
    },
  }),

  valueContainer: (base: any) => ({
    ...base,
    height: 42,
    padding: "0 14px",
  }),

  input: (base: any) => ({
    ...base,
    margin: 0,
    padding: 0,
    color: "#000000",
    fontFamily: fonts.regular,
  }),

  indicatorsContainer: (base: any) => ({
    ...base,
    height: 42,
  }),

  placeholder: (base: any) => ({
    ...base,
    color: "#B3B3B3",
    fontFamily: fonts.regular,
  }),

  singleValue: (base: any) => ({
    ...base,
    color: "#000000",
    fontFamily: fonts.regular,
  }),

  menu: (base: any) => ({
    ...base,
    backgroundColor: "#ffffff",
    borderRadius: 7,
    overflow: "hidden",
  }),

  menuList: (base: any) => ({
    ...base,
    backgroundColor: "#ffffff",
    paddingTop: 4,
    paddingBottom: 4,
  }),

  menuPortal: (base: any) => ({
    ...base,
    zIndex: 9999,
  }),

  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isSelected
      ? "#10B981"
      : state.isFocused
      ? "#ECFDF5"
      : "#ffffff",
    color: state.isSelected ? "#ffffff" : "#000000",
    fontSize: 14,
    fontFamily: fonts.regular,
    cursor: "pointer",
  }),
};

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

  formSide: {
    width: 580,
    maxWidth: "100%",
    height: "100%",
    backgroundColor: "#ffffff",
    justifyContent: "center",
    paddingHorizontal: 48,
  },

  textContainer: {
    alignItems: "center",
    gap: 20,
  },

  title: {
    textAlign: "center",
    fontSize: 32,
    fontFamily: fonts.extrabold,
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

  button: {
    width: "100%",
    height: 44,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: fonts.semibold,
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
  backToLogin: {
    position: "absolute",
    left: 24,
    bottom: 24,
    zIndex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#059669",
    borderRadius: 7,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backToLoginText: {
    color: "#ffffff",
    fontSize: 14,
    fontFamily: fonts.semibold,
  },
});