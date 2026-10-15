//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ImageSourcePropType,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import {
  useFonts,
  Inter_400Regular,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//O tipo refeição indica qual a refeição e dá o path para a imagem da refeição
type Refeicao = {
  imgPath: ImageSourcePropType;
  nomeRef: string;
};
//--------------------------------------------------COMPONENTE NOME DAS REFEIÇÕES NO SCROLL(NUTRICIONISTA)---------------------------------------------------------------------
export function MealHeader({ nomeRef, imgPath }: Refeicao) {
  const [ativo, setAtivo] = useState(false);
  const [horario, setHorario] = useState("");
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }
  return (
    <View style={styles.conteiner}>
      <View style={styles.conteiner_gap}>
        <View style={styles.gap_refeicao}>
          <Image
            source={imgPath}
            style={{ width: 35, height: 35, resizeMode: "contain" }}
          />
          <Text style={styles.refeicao}>{nomeRef}</Text>
        </View>
        <View style={styles.horarioContainer}>
          <AntDesign name="clock-circle" size={16} color="#64748B" />
          <TextInput
            value={horario}
            onChangeText={setHorario}
            placeholder="--:--"
            keyboardType="numeric"
            maxLength={5}
            style={styles.horarioInput}
          />
        </View>
      </View>
      <Pressable
        style={[styles.botao, ativo && styles.botao_ativo]}
        onPress={() => setAtivo((ativo) => !ativo)}
      >
        {ativo ? (
          <MaterialIcons name="check-circle" size={16} color="white" />
        ) : (
          <Image
            source={require("../../../../assets/images/add.png")}
            style={{ width: 16, height: 16 }}
          />
        )}
        <Text style={[styles.text_botao, ativo && styles.text_botao_ativo]}>
          {ativo ? `Adicionando ao ${nomeRef}` : "Adicionar Alimento"}
        </Text>
      </Pressable>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  conteiner: {
    width: 640,
    height: 50,
    backgroundColor: "#EAEAEA",
    flexDirection: "row",
    alignItems: "center",
    borderTopEndRadius: 12,
    borderTopStartRadius: 12,
  },
  conteiner_gap: {
    flexDirection: "row",
    alignItems: "center",
    width: 300,
  },
  gap_refeicao: {
    gap: 15,
    flexDirection: "row",
    marginLeft: 20,
    alignItems: "center",
  },
  refeicao: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#1E293B",
  },
  text_botao: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#059669",
  },
  text_botao_ativo: {
    color: "#FFFFFF",
  },
  botao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginLeft: "auto",
    marginRight: 12,

    paddingHorizontal: 10,
    height: 32,
    borderRadius: 10,

    flexShrink: 0,
  },
  botao_ativo: {
    backgroundColor: "#148c56",
  },
  horarioContainer: {
    width: 105,
    height: 36,

    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,

    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    gap: 8,
    marginLeft: 15,
  },
  horarioInput: {
    flex: 1,
    fontSize: 14,
    color: "#1E293B",
    padding: 0,
    ...({ outlineStyle: "none" } as any),
  },
});
