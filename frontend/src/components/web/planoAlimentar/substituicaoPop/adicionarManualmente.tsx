//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, Modal, StyleSheet, Pressable } from "react-native";
import React, { useState, useEffect } from "react";
import { Textfield } from "../Textfield";
import { FrequentFoods } from "../FrequentFoods";
import { buscarAlimentos } from "@/services/alimentos";
import { SkeletonFoodBank } from "../SkeletonFoodBank";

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
//Indica se o modal está visivel e a função para fechar o pop up
type Props = {
  visible: boolean;
  onClose: () => void;
  adicionandoSubstituto: (alimento: Alimentoref) => void;
};
//--------------------------------------------------COMPONENTE POP UP SUBSTITUTOS ADICIONADOS MANUALMENTE(NUTRICIONISTA)---------------------------------------------------------------------
export function AdicionarManualmente({
  visible,
  onClose,
  adicionandoSubstituto,
}: Props) {
  const [texto, setTexto] = useState(""); //Texto digitado no textFiled
  const [carregando, setCarregando] = useState(true); //Para saber se esta carregando o bd
  const [alimentos, setAlimentos] = useState<Alimentoref[]>([]);
  useEffect(() => {
    async function carregarAlimentos() {
      try {
        //Ativa o carregamento - skeleton aparece
        setCarregando(true);
        //Pega os alimentos do bd usando o service
        const dados = await buscarAlimentos();
        //Espera 2 seg para mostrar o bd carregado
        await new Promise((resolve) => setTimeout(resolve, 2000));
        //Formata a lista de alimentos(bd) do jeito que a gente quer
        const alimentosFormatados = dados.map((alimento) => ({
          id: alimento.id_alimento,
          nome: alimento.descricao,
          kcal: alimento.energia_kcal,
          proteina: alimento.proteina_g,
          carb: alimento.carboidratos_g,
          gordura: alimento.lipidios_g,
        }));
        //Guarda a lista de alimentos formatados
        setAlimentos(alimentosFormatados);
      } catch (erro) {
        console.error("Erro ao carregar alimentos:", erro);
      } finally {
        //Termina o carregamento
        setCarregando(false);
      }
    }
    carregarAlimentos();
  }, []);
  //Filtrando os alimentos pela barra de pesquisa
  const alimentosFiltrados = alimentos.filter((alimento) =>
    alimento.nome.split(",")[0].toLowerCase().includes(texto.toLowerCase()),
  );
  //Adiciona o alimento aos substitutos e fecha o pop up
  function selecionarAlimento(alimento: Alimentoref) {
    adicionandoSubstituto(alimento);
    onClose();
  }
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.text}>Adicionar alimentos manualmente</Text>
          <Textfield texto={texto} setTexto={setTexto} />
          {carregando ? (
            <SkeletonFoodBank />
          ) : (
            <FrequentFoods
              alimentos={alimentosFiltrados}
              adicionarAlimento={selecionarAlimento}
            />
          )}
          <Pressable style={styles.botao_cancelar} onPress={onClose}>
            <Text style={styles.text_botao_cancel}>Cancelar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Overlay para deixar o fundo desfocado
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  //Container que une o que ta presente no modal
  modalContainer: {
    width: "80%",
    maxWidth: 850,
    minHeight: 500,
    maxHeight: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    // sombra
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  //Estilização do texto de cabeçalho
  text: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "#1E293B",
    marginTop: 10,
  },
  //Estilização do botão de cancelar
  botao_cancelar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#eff1f4",
    height: 32,
    width: 80,
    marginTop: 20,
  },
  //Estilização do texto do botão
  text_botao_cancel: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#2e3352",
  },
});
