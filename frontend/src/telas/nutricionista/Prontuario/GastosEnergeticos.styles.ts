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
    fontSize: 15,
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
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  title: {
    fontSize: 30,
    fontFamily: fonts.bold,
    color: "#111827",
  },

  subtitle: {
    marginTop: 7,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: "#6B7280",
  },

  saveButton: {
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: "#10B981",
  },

  saveButtonText: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: "#FFFFFF",
  },

  card: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 23,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: "#D8DADD",
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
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
    marginTop: 15,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: fonts.regular,
    color: "#6B7280",
  },

  typeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 18,
  },

  typeButton: {
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },

  typeButtonSelected: {
    borderColor: "#10B981",
    backgroundColor: "#ECFDF5",
  },

  typeButtonText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: "#4B5563",
  },

  typeButtonTextSelected: {
    fontFamily: fonts.semibold,
    color: "#059669",
  },

  topCards: {
    width: "100%",
    flexDirection: "row",
    gap: 24,
  },

  fieldGroup: {
    width: "100%",
    gap: 7,
    marginTop: 18,
  },

  row: {
    width: "100%",
    flexDirection: "row",
    gap: 16,
    marginTop: 18,
  },

  halfField: {
    flex: 1,
    minWidth: 0,
    gap: 7,
  },

  label: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: "#292929",
  },

  input: {
    width: "100%",
    height: 42,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
    fontSize: 15,
    fontFamily: fonts.regular,
    color: "#292929",
    outlineColor: "#10B981",
  },

  descriptionInput: {
    height: 78,
    paddingTop: 12,
    paddingBottom: 12,
  },

  iconInput: {
    width: "100%",
    height: 42,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
  },

  iconInputField: {
    flex: 1,
    height: "100%",
    borderWidth: 0,
    fontSize: 15,
    fontFamily: fonts.regular,
    color: "#292929",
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
    paddingHorizontal: 14,
    borderWidth: 0,
    fontSize: 15,
    fontFamily: fonts.regular,
    color: "#292929",
  },

  suffix: {
    flexShrink: 0,
    paddingRight: 14,
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: "#6B7280",
  },

  infoBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginTop: 20,
    padding: 13,
    borderRadius: 8,
    backgroundColor: "#ECFDF5",
  },

  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    fontFamily: fonts.regular,
    color: "#047857",
  },

  calculationFields: {
    width: "100%",
    flexDirection: "row",
    gap: 20,
    marginTop: 20,
  },

  selectField: {
    flex: 1,
    minWidth: 0,
    gap: 7,
  },

  activityHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  addButton: {
    height: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#10B981",
    borderRadius: 7,
    backgroundColor: "#ECFDF5",
  },

  addButtonText: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: "#059669",
  },

  emptyActivity: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 9,
    backgroundColor: "#F9FAFB",
  },

  emptyActivityIcon: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 21,
    backgroundColor: "#F3F4F6",
  },

  emptyActivityContent: {
    flex: 1,
  },

  emptyActivityTitle: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: "#4B5563",
  },

  emptyActivityDescription: {
    marginTop: 3,
    fontSize: 13,
    lineHeight: 18,
    fontFamily: fonts.regular,
    color: "#9CA3AF",
  },

  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 11,
    paddingHorizontal: 2,
  },

  checkbox: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
  },

  checkboxSelected: {
    borderColor: "#10B981",
    backgroundColor: "#10B981",
  },

  checkboxLabel: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: "#292929",
  },

  checkboxDescription: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: "#6B7280",
  },

  resultCard: {
    width: "100%",
    paddingHorizontal: 23,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: "#A7F3D0",
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
  },

  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  resultEmpty: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 20,
    borderRadius: 9,
    backgroundColor: "#F0FDF4",
  },

  resultIcon: {
    width: 46,
    height: 46,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 23,
    backgroundColor: "#D1FAE5",
  },

  resultEmptyTitle: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: "#065F46",
  },

  resultEmptyDescription: {
    marginTop: 3,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: "#047857",
  },

  actions: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 14,
    marginTop: 2,
  },

  cancelButton: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
  },

  cancelButtonText: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: "#4B5563",
  },

  calculateButton: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 25,
    borderRadius: 8,
    backgroundColor: "#10B981",
  },

  calculateButtonText: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: "#FFFFFF",
  },
  sexoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 0,
  },
  feedbackBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  feedbackSucesso: { backgroundColor: "#ECFDF5", borderColor: "#A7F3D0" },
  feedbackErro: { backgroundColor: "#FEF2F2", borderColor: "#FECACA" },
  feedbackTextoSucesso: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: "#047857",
  },
  feedbackTextoErro: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
    color: "#B91C1C",
  },
  fieldHint: {
    alignSelf: "flex-end",
    fontSize: 14,
    fontFamily: fonts.medium,
    color: "#B45309",
  },
  calculateButtonDisabled: { opacity: 0.5 },
  loadingBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
  },
  cardColuna: {
    paddingHorizontal: 23,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: "#D8DADD",
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
  },
  sexoButton: { flex: 1, height: 42, paddingHorizontal: 8 },
});
