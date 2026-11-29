import { View, Text, Pressable } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { styles } from "@/telas/nutricionista/Prontuario/ProntuarioTabs.styles";

interface DocProps {
  nomeDoc: string;
  dataDoc: string;
  onExcluir: () => void;
  onBaixar: () => void;
  desabilitado?: boolean;
}

export function DocContainer({
  nomeDoc,
  dataDoc,
  onExcluir,
  onBaixar,
  desabilitado = false,
}: DocProps) {
  return (
    <View style={styles.docContainerD}>
      <Ionicons name="document-outline" size={35} color="#333" />
      <View style={{ flexDirection: "column", gap: 3 }}>
        <Text style={[styles.titleD, { fontSize: 16 }]}>{nomeDoc}</Text>
        <Text style={[styles.descriptionD, { fontSize: 15 }]}>
          Adicionado em {dataDoc}
        </Text>
      </View>
      <View style={{ marginLeft: "auto", flexDirection: "row", gap: 10 }}>
        <Pressable onPress={onExcluir} disabled={desabilitado}>
          <Ionicons name="trash-outline" size={30} color="#333" />
        </Pressable>

        <Pressable onPress={onBaixar} disabled={desabilitado}>
          <Ionicons name="download-outline" size={30} color="#333" />
        </Pressable>
      </View>
    </View>
  );
}
