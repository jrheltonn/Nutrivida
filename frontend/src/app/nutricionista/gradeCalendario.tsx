import React from "react";
import { View } from "react-native";
import GradeCalendario from "../../components/web/GradeCalendario";
import { Navbar } from "../../components/web/Navbar";

export default function GradeCalendarioPage() {
  return (
    <View style={{ flex: 1, flexDirection: "row", backgroundColor: "#f8fafc" }}>
      <Navbar page="calendar" pacienteSelecionado={false} />

      <View style={{ flex: 1, marginLeft: 90, padding: 16 }}>
        <GradeCalendario />
      </View>
    </View>
  );
}