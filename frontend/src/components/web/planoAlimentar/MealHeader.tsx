//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  ImageSourcePropType,
  Modal,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//O tipo refeição indica qual a refeição e dá o path para a imagem da refeição
type Refeicao = {
  imgPath: ImageSourcePropType;
  nomeRef: string;
  ativo: boolean;
  setAtivo: () => void;
  horario: string;
  setHorario: (horario: string) => void;
};
//--------------------------------------------------COMPONENTE NOME DAS REFEIÇÕES NO SCROLL(NUTRICIONISTA)---------------------------------------------------------------------
export function MealHeader({
  nomeRef,
  imgPath,
  ativo,
  setAtivo,
  horario,
  setHorario,
}: Refeicao) {
  const [seletorVisivel, setSeletorVisivel] = useState(false);
  const [horaSelecionada, setHoraSelecionada] = useState("");
  const [minutoSelecionado, setMinutoSelecionado] = useState("");
  const horas = Array.from({ length: 24 }, (_, indice) =>
    String(indice).padStart(2, "0"),
  );
  const minutos = Array.from({ length: 60 }, (_, indice) =>
    String(indice).padStart(2, "0"),
  );

  function abrirSeletor() {
    const [horaAtual = "", minutoAtual = ""] = horario.split(":");
    setHoraSelecionada(horaAtual);
    setMinutoSelecionado(minutoAtual);
    setSeletorVisivel(true);
  }

  function confirmarHorario() {
    if (!horaSelecionada || !minutoSelecionado) return;
    setHorario(`${horaSelecionada}:${minutoSelecionado}`);
    setSeletorVisivel(false);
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
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Selecionar horário da refeição"
            onPress={abrirSeletor}
            style={styles.horarioBotao}
          >
            <Text style={styles.horarioTexto}>{horario || "--:--"}</Text>
          </Pressable>
        </View>
      </View>
      <Pressable
        style={[styles.botao, ativo && styles.botao_ativo]}
        onPress={setAtivo}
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
      <Modal
        visible={seletorVisivel}
        transparent
        animationType="fade"
        onRequestClose={() => setSeletorVisivel(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalConteudo}>
            <Text style={styles.modalTitulo}>Selecionar horário</Text>
            <View style={styles.opcoesHorario}>
              <View style={styles.colunaHorario}>
                <Text style={styles.tituloColuna}>Hora</Text>
                <ScrollView style={styles.listaOpcoes}>
                  {horas.map((hora) => (
                    <Pressable
                      key={hora}
                      onPress={() => setHoraSelecionada(hora)}
                      style={[
                        styles.opcaoHorario,
                        horaSelecionada === hora && styles.opcaoSelecionada,
                      ]}
                    >
                      <Text
                        style={[
                          styles.textoOpcao,
                          horaSelecionada === hora &&
                            styles.textoOpcaoSelecionada,
                        ]}
                      >
                        {hora}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
              <View style={styles.colunaHorario}>
                <Text style={styles.tituloColuna}>Minuto</Text>
                <ScrollView style={styles.listaOpcoes}>
                  {minutos.map((minuto) => (
                    <Pressable
                      key={minuto}
                      onPress={() => setMinutoSelecionado(minuto)}
                      style={[
                        styles.opcaoHorario,
                        minutoSelecionado === minuto &&
                          styles.opcaoSelecionada,
                      ]}
                    >
                      <Text
                        style={[
                          styles.textoOpcao,
                          minutoSelecionado === minuto &&
                            styles.textoOpcaoSelecionada,
                        ]}
                      >
                        {minuto}
                      </Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            </View>
            <View style={styles.acoesModal}>
              <Pressable
                onPress={() => setSeletorVisivel(false)}
                style={styles.botaoCancelar}
              >
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </Pressable>
              <Pressable
                onPress={confirmarHorario}
                disabled={!horaSelecionada || !minutoSelecionado}
                style={[
                  styles.botaoConfirmar,
                  (!horaSelecionada || !minutoSelecionado) &&
                    styles.botaoDesabilitado,
                ]}
              >
                <Text style={styles.textoConfirmar}>Confirmar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
  horarioBotao: {
    flex: 1,
  },
  horarioTexto: {
    fontSize: 14,
    color: "#1E293B",
    padding: 0,
    textAlign: "center",
  },
  modalFundo: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(15, 23, 42, 0.45)",
  },
  modalConteudo: {
    width: 340,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  modalTitulo: {
    marginBottom: 16,
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
  },
  opcoesHorario: {
    flexDirection: "row",
    gap: 16,
  },
  colunaHorario: {
    flex: 1,
  },
  tituloColuna: {
    marginBottom: 8,
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#64748B",
  },
  listaOpcoes: {
    height: 220,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
  },
  opcaoHorario: {
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  opcaoSelecionada: {
    backgroundColor: "#E0F6EE",
  },
  textoOpcao: {
    fontSize: 15,
    color: "#1E293B",
  },
  textoOpcaoSelecionada: {
    fontFamily: "Inter_700Bold",
    color: "#047857",
  },
  acoesModal: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 16,
  },
  botaoCancelar: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  textoCancelar: {
    fontSize: 14,
    color: "#64748B",
  },
  botaoConfirmar: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#148c56",
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  textoConfirmar: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
});
