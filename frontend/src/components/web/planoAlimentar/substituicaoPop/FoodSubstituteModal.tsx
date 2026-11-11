//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  Pressable,
} from "react-native";
import React, { useState, useEffect, useMemo } from "react";
import { SubstituteHeader } from "./SubstituteHeader";
import { FoodSelect } from "./FoodSelect";
import { AllBottoms } from "./AllBottoms";
import { SearchList } from "./SearchList";
import { SelectList } from "./SelectList";
import { buscarAlimentos } from "@/services/alimentos";
import Entypo from "@expo/vector-icons/Entypo";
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
//Indica se o modal está visivel,função para fechar o pop up e qual alimento estamos nos referindo
type Props = {
  alimento: Alimentoref | null;
  visible: boolean;
  onClose: () => void;
  onSalvar: (substitutos: Substituto[]) => void;
  substitutosIniciais: Substituto[];
};
//Tipo para ver qual check box está conectada
type FiltrosMacros = {
  carb: boolean;
  proteina: boolean;
  gordura: boolean;
};
//--------------------------------------------------COMPONENTE POP UP SUBSTITUTOS(NUTRICIONISTA)---------------------------------------------------------------------
export function FoodSubstituteModal({
  alimento,
  visible,
  onClose,
  onSalvar,
  substitutosIniciais,
}: Props) {
  const [alimentoBanco, setAlimentoBanco] = useState<Alimentoref[]>([]);
  const [filtros, setFiltros] = useState<FiltrosMacros>({
    carb: false,
    proteina: false,
    gordura: false,
  });
  const [buscaRealizada, setBuscaRealizada] = useState(false); //Se clicou no botão de busca
  useEffect(() => {
    async function carregarAlimentos() {
      try {
        //Pega os alimentos do bd usando o service
        const dados = await buscarAlimentos();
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
        setAlimentoBanco(alimentosFormatados);
      } catch (erro) {
        console.error("Erro ao carregar alimentos:", erro);
      }
    }
    carregarAlimentos();
  }, []);
  //Função para comparação das macros para ver se ta dentro da margem
  function nutrientesSemelhantes(
    alimento: Alimentoref,
    original: Alimentoref,
    filtros: FiltrosMacros,
  ) {
    //Margem de comparação entre os nutrientes(20%)
    const tolerancia = 0.2;
    function semelhante(valor: number, referencia: number) {
      const margem = Math.max(referencia * tolerancia, 0.5);
      return Math.abs(valor - referencia) <= margem;
    }
    if (filtros.carb && !semelhante(alimento.carb, original.carb)) return false;
    if (filtros.proteina && !semelhante(alimento.proteina, original.proteina))
      return false;
    if (filtros.gordura && !semelhante(alimento.gordura, original.gordura))
      return false;
    return true;
  }
  //Hook do React utilizado para memorizar o resultado de um cálculo entre renderizações
  const alimentosFiltrados = useMemo(() => {
    //Se a busca não foi realiazada, então não aparece
    if (!alimento || !buscaRealizada) return [];
    //Verifica se algum filtro está ativo
    const algumFiltro = filtros.carb || filtros.proteina || filtros.gordura;
    //Se nenhum macro foi selecionado, então não aparece
    if (!algumFiltro) return [];
    //Faz um filter em todos os alimentos do BD, vendo se não é o mesmo alimento que ta sendo pesquisado e chamando a função
    return alimentoBanco.filter(
      (item) =>
        item.id !== alimento.id &&
        nutrientesSemelhantes(item, alimento, filtros),
    );
  }, [alimentoBanco, alimento, filtros, buscaRealizada]); //Dependencias do useMemo

  //Lista que guarda os alimentos Substitutos
  const [substitutos, setSubstitutos] = useState<Substituto[]>([]);

  useEffect(() => {
    if (visible) {
      setSubstitutos([...substitutosIniciais]);
    }
  }, [visible, alimento?.id, substitutosIniciais]);

  //Adicionando alimentos a lista de substitutos
  function adicionarSubstituto(alimento: Alimentoref) {
    //Pega o substitutos atuais
    setSubstitutos((atual) => {
      //Verifica se o alimento que ta tentando adicionar já está na lista
      if (atual.some((item) => item.id === alimento.id)) {
        return atual;
      }
      //Se ele não tiver, faz um spreed do que já tem na lista e adiciona o alimento
      return [...atual, { ...alimento, quantidade: 0 }];
    });
  }

  //Função de remover o alimento da refeição
  function removerSubstituto(id: number) {
    setSubstitutos((atual) => atual.filter((alimento) => alimento.id !== id));
  }

  //Função para atualizar a quantidade do substituto
  function atualizarQuantidadeSubstituto(id: number, quantidade: number) {
    setSubstitutos((atual) =>
      atual.map((item) => (item.id === id ? { ...item, quantidade } : item)),
    );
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
          <SubstituteHeader onClose={onClose} />
          <ScrollView
            style={styles.scroll}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={styles.scrollContent}
          >
            <FoodSelect alimento={alimento} />
            <AllBottoms
              adicionandoSubstituto={adicionarSubstituto}
              onBuscar={(filtrosSelecionados) => {
                setFiltros(filtrosSelecionados);
                setBuscaRealizada(true);
              }}
            />
            <SearchList
              alimentos={alimentosFiltrados}
              adicionandoSubstituto={adicionarSubstituto}
              substitutos={substitutos}
            />
            <SelectList
              alimentos={substitutos}
              removerAlimento={removerSubstituto}
              atualizarQuantidade={atualizarQuantidadeSubstituto}
            />
            <View style={styles.container_botao}>
              <Pressable style={styles.botao_cancelar} onPress={onClose}>
                <Text style={styles.text_botao_cancel}>Cancelar</Text>
              </Pressable>
              <Pressable
                style={styles.botao_adiciona}
                onPress={() => {
                  onSalvar(substitutos);
                  onClose();
                }}
              >
                <Entypo name="check" size={16} color="white" />
                <Text style={styles.text_botao}>Salvar substitutos</Text>
              </Pressable>
            </View>
          </ScrollView>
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
  //Estilização do conteúdo do scroll
  scrollContent: {
    paddingBottom: 10,
  },
  //Define como o scroll cresce
  scroll: {
    flex: 1,
  },
  //Estilização do botão de adicionar
  botao_adiciona: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    borderRadius: 8,
    backgroundColor: "#05ba7f",
    height: 32,
    width: 160,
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
  },
  //Container que agrupa os botões
  container_botao: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
    marginLeft: 32,
  },
  //Estilização do texto do botão de adicionar
  text_botao: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 600,
    color: "white",
  },
  //Estilização do texto do botão de cancelar
  text_botao_cancel: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    fontWeight: 700,
    color: "#2e3352",
  },
});
