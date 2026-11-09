import { StyleSheet } from "react-native";
import { fonts } from "../../../styles/fonts";

export const selectStyles = {
  control: (base: any, state: any) => ({
    ...base,
    width: "100%",
    minHeight: 42,
    height: 42,
    borderRadius: 7,
    borderColor: state.isFocused ? "#10B981" : "#D1D5DB",
    backgroundColor: "#FFFFFF",
    boxShadow: "none",
    fontSize: 16,
    fontFamily: fonts.regular,
    cursor: "pointer",

    "&:hover": {
      borderColor: state.isFocused ? "#10B981" : "#D1D5DB",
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
    color: "#292929",
    fontFamily: fonts.regular,
  }),

  singleValue: (base: any) => ({
    ...base,
    color: "#292929",
    fontFamily: fonts.regular,
  }),

  placeholder: (base: any) => ({
    ...base,
    color: "#9CA3AF",
    fontFamily: fonts.regular,
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  indicatorsContainer: (base: any) => ({
    ...base,
    height: 42,
  }),

  dropdownIndicator: (base: any) => ({
    ...base,
    color: "#6B7280",
    paddingRight: 10,

    "&:hover": {
      color: "#6B7280",
    },
  }),

  menu: (base: any) => ({
    ...base,
    borderRadius: 7,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    zIndex: 9999,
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
      : "#FFFFFF",
    color: state.isSelected ? "#FFFFFF" : "#292929",
    fontFamily: fonts.regular,
    fontSize: 14,
    cursor: "pointer",
  }),
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    width: "100%",
    paddingHorizontal: 32,
    paddingTop: 48,
    paddingBottom: 48,
    gap: 24,
  },

  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontFamily: fonts.bold,
    color: "#111827",
  },

  subtitle: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: "#6B7280",
  },

  topCards: {
    width: "100%",
    flexDirection: "row",
    gap: 24,
  },

  bottomCards: {
    width: "100%",
    flexDirection: "row",
    gap: 24,
  },

  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D8DADD",
    borderRadius: 13,
    paddingHorizontal: 23,
    paddingVertical: 24,
    gap: 17,
  },

  preferenceCard: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D8DADD",
    borderRadius: 13,
    paddingHorizontal: 23,
    paddingVertical: 24,
  },

  cardTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  cardTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: "#292929",
  },

  cardDescription: {
    marginTop: 20,
    marginBottom: 16,
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: "#6B7280",
  },

  fieldGroup: {
    width: "100%",
    gap: 7,
  },

  row: {
    width: "100%",
    flexDirection: "row",
    gap: 16,
  },

  halfField: {
    flex: 1,
    minWidth: 0,
    gap: 7,
  },

  label: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: "#292929",
  },

  input: {
    width: "100%",
    height: 42,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: "#292929",
    outlineColor: "#10B981",
  },

  inputWithSuffix: {
    width: "100%",
    height: 42,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
  },

  inputSuffixField: {
    flex: 1,
    minWidth: 0,
    height: "100%",
    paddingHorizontal: 12,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: "#292929",
    borderWidth: 0,
  },

  suffix: {
    width: 42,
    flexShrink: 0,
    textAlign: "right",
    paddingRight: 12,
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: "#6B7280",
  },

  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 11,
  },

  chip: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E1E4E8",
    backgroundColor: "#F3F4F6",
  },

  chipSelected: {
    borderColor: "#10B981",
    backgroundColor: "#ECFDF5",
  },

  chipText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: "#4B5563",
  },

  chipTextSelected: {
    fontFamily: fonts.semibold,
    color: "#059669",
  },

  actions: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 16,
    marginTop: 8,
  },

  cancelButton: {
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },

  cancelButtonText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: "#4B5563",
  },

  submitButton: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 28,
    borderRadius: 8,
    backgroundColor: "#10B981",

    shadowColor: "#10B981",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },

  submitButtonText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: "#FFFFFF",
  },
});