import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import GradeCalendario from "../../components/web/GradeCalendario";
import ModalDetalhesConsulta from "../../components/web/ModalDetalhesConsulta";

export default function CalendarioTestePage() {
  const [consultaSelecionada, setConsultaSelecionada] = useState<any>(null);

  return (
    <View style={styles.container}>
      <GradeCalendario onAoSelecionarConsulta={setConsultaSelecionada} />

      <ModalDetalhesConsulta
        visible={!!consultaSelecionada}
        consulta={consultaSelecionada}
        onClose={() => setConsultaSelecionada(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 16,
  },
});
