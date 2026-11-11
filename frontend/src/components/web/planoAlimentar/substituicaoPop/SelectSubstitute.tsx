//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Pressable, StyleSheet, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import AntDesign from "@expo/vector-icons/AntDesign";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Indica o alimento puxado do banco de dados com seus respectivos valores nutricionais
type Alimentoref = {
  id: number;
  nome: string;
  kcal: number;
  proteina: number;
  carb: number;
  gordura: number;
};
type Substituto = Alimentoref & {
  quantidade: number;
};
//--------------------------------------------------COMPONENTE LINHA QUE MOSTRA O SUBSTITUTO ESCOLHIDO(NUTRICIONISTA)---------------------------------------------------------------------
export function SelectSubstitute({
  alimento,
  removerAlimento,
  atualizarQuantidade,
}: {
  alimento: Substituto;
  removerAlimento: (id: number) => void;
  atualizarQuantidade: (id: number, quantidade: number) => void;
}) {
  const [quantidade, setQuantidade] = useState(
    alimento.quantidade > 0 ? String(alimento.quantidade) : "",
  );
  //Função para alterar os detalhes nutricionais de acordo com as grams
  function alteraInfo(quantidade: number, info: number) {
    return ((info * quantidade) / 100).toFixed(1);
  }
  useEffect(() => {
    setQuantidade(alimento.quantidade > 0 ? String(alimento.quantidade) : "");
  }, [alimento.id, alimento.quantidade]);
  return (
    <View style={styles.container}>
      <View style={styles.container_info}>
        <Text style={styles.text_alimento}>{alimento.nome}</Text>
        <View style={styles.container_macro}>
          <Text style={styles.text_kcal}>
            {alteraInfo(alimento.quantidade, alimento.kcal)} kcal
          </Text>
          <AntDesign
            name="line"
            size={10}
            color="#E2E8F0"
            style={{ transform: [{ rotate: "90deg" }] }}
          />
          <View style={styles.gap_macros_grama}>
            <Entypo name="dot-single" size={18} color="#F43F5E" />
            <Text style={styles.text_macro}>
              P: {alteraInfo(alimento.quantidade, alimento.proteina)}g
            </Text>
          </View>
          <View style={styles.gap_macros_grama}>
            <Entypo name="dot-single" size={18} color="#3B82F6" />
            <Text style={styles.text_macro}>
              C: {alteraInfo(alimento.quantidade, alimento.carb)}g
            </Text>
          </View>
          <View style={styles.gap_macros_grama}>
            <Entypo name="dot-single" size={18} color="#EAB308" />
            <Text style={styles.text_macro}>
              G: {alteraInfo(alimento.quantidade, alimento.gordura)}g
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.conteiner_crud}>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={quantidade}
            onChangeText={setQuantidade}
            maxLength={5}
            keyboardType="decimal-pad"
            onBlur={() => {
              const gramas = Number(quantidade.replace(",", ".")) || 0;
              atualizarQuantidade(alimento.id, gramas);
            }}
          />
          <Text style={styles.unidade}>g</Text>
        </View>
        <Pressable
          style={styles.conteiner_botao}
          onPress={() => removerAlimento(alimento.id)}
        >
          <Feather name="trash" size={18} color="#EF4444" />
          <Text style={styles.text_remover}>Remover</Text>
        </Pressable>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Estilização do container que engloba o alimento + valores nutricionais + botão de adicionar
  container: {
    backgroundColor: "white",
    borderColor: "#E2E8F0",
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",

    width: 752,
    height: 68,

    paddingHorizontal: 14,
  },
  //Conteiner que agrupa o Textinput e o botão de remover
  conteiner_crud: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  //Conteiner do botao de excluir
  conteiner_botao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  //Deetermina o tamanho do view
  container_info: {
    width: 485,
  },
  //Container que agrupa o TEXTINPUT + text
  inputContainer: {
    width: 80,
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",

    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    backgroundColor: "#F8FAFC",

    paddingHorizontal: 10,
  },
  //Estilização do Teextinput
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
    textAlign: "right",

    borderWidth: 0,
    padding: 0,
    ...({ outlineStyle: "none" } as any),
  },
  //Estilização do texto da unidade
  unidade: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#64748B",
    marginLeft: 2,
  },
  //Estilização do texto do nome do alimento
  text_alimento: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "black",
  },
  //Estilização do container que engloba as informações nutricionais
  container_macro: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  //Estilização do texto da kcal
  text_kcal: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#10B981",
  },
  //Estilização do texto dos macronutrientes
  text_macro: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    fontWeight: "regular",
    color: "#64748B",
  },
  //Estilização do texto do botão de remover
  text_remover: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    fontWeight: "bold",
    color: "#EF4444",
  },
  //Estilização do Container que engloba o circulo colorido + macronutriente
  gap_macros_grama: {
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
  },
  //Estilização do círculo
  circulo_add: {
    borderRadius: "100%",
    height: 32,
    width: 32,
    backgroundColor: "#ECFDF5",
    alignItems: "center",
    justifyContent: "center",
  },
});
