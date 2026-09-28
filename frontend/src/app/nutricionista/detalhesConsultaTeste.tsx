import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import GradeCalendario from "../../components/web/GradeCalendario";
import ModalDetalhesConsulta from "../../components/web/ModalDetalhesConsulta";
import { Navbar } from "../../components/web/Navbar";

export default function DetalhesConsultaTestePage() {
  const [consultaSelecionada, setConsultaSelecionada] = useState<any>(null);

  return (
    <View style={styles.pageLayout}>
      <Navbar page="calendar" pacienteSelecionado={false} />

      <View style={styles.contentArea}>
        <GradeCalendario onAoSelecionarConsulta={setConsultaSelecionada} />

        <ModalDetalhesConsulta
          visible={!!consultaSelecionada}
          consulta={consultaSelecionada}
          onClose={() => setConsultaSelecionada(null)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pageLayout: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f8fafc",
  },
  contentArea: {
    flex: 1,
    marginLeft: 90,
    padding: 16,
  },
});
