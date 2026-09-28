import React, { useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import ModalNovaConsulta from "../../components/web/ModalNovaConsulta";

export default function NovaConsultaTestePage() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Button title="Abrir modal de nova consulta" onPress={() => setVisible(true)} />

      <ModalNovaConsulta
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
  },
});
