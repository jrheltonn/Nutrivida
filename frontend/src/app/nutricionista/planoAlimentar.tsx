import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { PlanoAlimentar } from "../../telas/nutricionista/PlanoAlimentar/PlanoAlimentar";

export default function PlanoAlimentarPage() {
  const { pacienteId, nome, objetivo } = useLocalSearchParams<{
    pacienteId?: string;
    nome?: string;
    objetivo?: string;
  }>();

  if (!pacienteId) {
    return (
      <View style={{ padding: 32 }}>
        <Text>Selecione um paciente para abrir o plano alimentar.</Text>
      </View>
    );
  }

  return (
    <PlanoAlimentar
      pacienteId={pacienteId}
      nome={nome ?? "Paciente"}
      objetivo={objetivo ?? "Não informado"}
    />
  );
}