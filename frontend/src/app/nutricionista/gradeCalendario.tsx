import React from "react";
import { View } from "react-native";
import TelaAgendaSemanal from "../../telas/nutricionista/Calendario/TelaAgendaSemanal";

export default function GradeCalendarioPage() {
  return (
    <View style={{ flex: 1, flexDirection: "row", backgroundColor: "#f8fafc" }}>
      <View style={{ flex: 1, paddingLeft: 100, padding: 16 }}>
        <TelaAgendaSemanal />
      </View>
    </View>
  );
}