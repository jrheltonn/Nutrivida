//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Text, StyleSheet, ScrollView } from "react-native";
import React, { useState, forwardRef, useImperativeHandle } from "react";
import { SectionHeaderRF } from "./SectionHeaderRF";
import { MealHeader } from "./MealHeader";
import { MealList } from "./MealList";
import { MealSubtotal } from "./MealSubtotal";
import { SeletorSemana } from "./SeletorSemana";
import { FoodSubstituteModal } from "./substituicaoPop/FoodSubstituteModal";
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
//Qual refeição está ativa?
type TipoRefeicao =
  | "cafe_da_manha"
  | "brunch"
  | "almoco"
  | "lanche_tarde"
  | "jantar"
  | "lanche_noite"
  | "ceia";
// Alimento selecionado para uma refeição
type AlimentoSelecionado = Alimentoref & {
  quantidade: number;
};
//Passando a função de adicionar - informa que a refencia do mealBank vai mandar essa função
export type MealBankRef = {
  adicionarAlimento: (alimento: Alimentoref) => void;
};
//--------------------------------------------------COMPONENTE MEAL BANK COMPLETO---------------------------------------------------------------------
//o Foward ref permite que o MealBank receba uma referência enviada pelo componente pai.
export const MealBank = forwardRef<MealBankRef>((props, ref) => {
  //Flag
  const [alimentoSelecionado, setAlimentoSelecionado] =
    useState<Alimentoref | null>(null);
  function abrirSubstitutos(alimento: Alimentoref) {
    // Lógica para abrir os substitutos do alimento(pop up)
    setAlimentoSelecionado(alimento);
  }
  function fecharSubstitutos() {
    // Lógica para fechar os substitutos do alimento(pop up)
    setAlimentoSelecionado(null);
  }
  //Botão de selecionar refeição
  const [refeicaoAtiva, setRefeicaoAtiva] = useState<TipoRefeicao | null>(null);
  //Tipamos os objetos - chave é a refeição e o valor é uma lista o que vem em alimentoRef
  type Refeicoes = Record<TipoRefeicao, AlimentoSelecionado[]>;
  //Lista de alimentos de cada lista
  const [refeicoes, setRefeicoes] = useState<Refeicoes>({
    cafe_da_manha: [],
    brunch: [],
    almoco: [],
    lanche_tarde: [],
    jantar: [],
    lanche_noite: [],
    ceia: [],
  });
  function adicionarAlimento(alimento: Alimentoref) {
    //Se não tem refeição selecionada, não faço nada
    if (refeicaoAtiva == null) return;
    //Some verifica se algum elemento da lista bate com o id do alimento que to tentando adicionar
    if (refeicoes[refeicaoAtiva].some((item) => item.id === alimento.id))
      return;
    setRefeicaoAtiva(null);
    setRefeicoes((atual) => ({
      //Mantem o estado atual de todas as refeições
      ...atual,
      //[chave para a lista]: [conserva o que já ta na lista e adiciona]
      [refeicaoAtiva]: [
        ...atual[refeicaoAtiva],
        { ...alimento, quantidade: 0 },
      ],
    }));
  }
  //Permite que o componente pai(PlanoAlimentar) acesse a função
  useImperativeHandle(ref, () => ({
    adicionarAlimento,
  }));
  //Função de remover o alimento da refeição
  function removerAlimento(refeicao: TipoRefeicao, idAlimento: number) {
    setRefeicoes((atual) => ({
      //Mantem o estado atual
      ...atual,
      //[chave para a lista]: pega a lista e faz um filter nela pelo id
      [refeicao]: atual[refeicao].filter(
        (alimento) => alimento.id !== idAlimento,
      ),
    }));
  }
  //Função para somar os macronutrientes da refeição
  function somaNutrientes(alimentos: AlimentoSelecionado[]) {
    //Reduce percorre todos os alimentos e vai somando seus nutrientes
    return alimentos.reduce(
      (total, alimento) => ({
        kcal: total.kcal + (alimento.kcal * alimento.quantidade) / 100,
        proteina:
          total.proteina + (alimento.proteina * alimento.quantidade) / 100,
        carb: total.carb + (alimento.carb * alimento.quantidade) / 100,
        gordura: total.gordura + (alimento.gordura * alimento.quantidade) / 100,
      }),
      {
        kcal: 0,
        proteina: 0,
        carb: 0,
        gordura: 0,
      },
    );
  }
  //Função de atualizar a quantidade do alimento para o subtotal
  function atualizarQuantidade(
    refeicao: TipoRefeicao,
    id: number,
    quantidade: number,
  ) {
    setRefeicoes((atual) => ({
      ...atual,
      [refeicao]: atual[refeicao].map((alimento) =>
        alimento.id === id ? { ...alimento, quantidade } : alimento,
      ),
    }));
  }
  return (
    <View style={styles.container}>
      <SectionHeaderRF />
      <SeletorSemana />
      <View style={styles.mealsArea}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={true}
        >
          <View>
            <MealHeader
              nomeRef="Café da Manhã"
              imgPath={require("../../../../assets/images/flat-white.png")}
              ativo={refeicaoAtiva === "cafe_da_manha"}
              setAtivo={() =>
                setRefeicaoAtiva(
                  refeicaoAtiva === "cafe_da_manha" ? null : "cafe_da_manha",
                )
              }
            />
            <MealList
              alimentos={refeicoes.cafe_da_manha}
              abrirSubstitutos={abrirSubstitutos}
              removerAlimento={(id) => removerAlimento("cafe_da_manha", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("cafe_da_manha", id, quantidade)
              }
            />
            <MealSubtotal
              nutrientes={somaNutrientes(refeicoes.cafe_da_manha)}
            />
          </View>
          <View>
            <MealHeader
              nomeRef="Brunch"
              imgPath={require("../../../../assets/images/chicken-biryani.png")}
              ativo={refeicaoAtiva === "brunch"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "brunch" ? null : "brunch")
              }
            />
            <MealList
              alimentos={refeicoes.brunch}
              abrirSubstitutos={abrirSubstitutos}
              removerAlimento={(id) => removerAlimento("brunch", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("brunch", id, quantidade)
              }
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.brunch)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Almoço"
              imgPath={require("../../../../assets/images/chicken-biryani.png")}
              ativo={refeicaoAtiva === "almoco"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "almoco" ? null : "almoco")
              }
            />
            <MealList
              alimentos={refeicoes.almoco}
              abrirSubstitutos={abrirSubstitutos}
              removerAlimento={(id) => removerAlimento("almoco", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("almoco", id, quantidade)
              }
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.almoco)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Lanche da tarde"
              imgPath={require("../../../../assets/images/chicken-biryani.png")}
              ativo={refeicaoAtiva === "lanche_tarde"}
              setAtivo={() =>
                setRefeicaoAtiva(
                  refeicaoAtiva === "lanche_tarde" ? null : "lanche_tarde",
                )
              }
            />
            <MealList
              alimentos={refeicoes.lanche_tarde}
              abrirSubstitutos={abrirSubstitutos}
              removerAlimento={(id) => removerAlimento("lanche_tarde", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("lanche_tarde", id, quantidade)
              }
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.lanche_tarde)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Jantar"
              imgPath={require("../../../../assets/images/bread.png")}
              ativo={refeicaoAtiva === "jantar"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "jantar" ? null : "jantar")
              }
            />
            <MealList
              alimentos={refeicoes.jantar}
              abrirSubstitutos={abrirSubstitutos}
              removerAlimento={(id) => removerAlimento("jantar", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("jantar", id, quantidade)
              }
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.jantar)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Lanche da Noite"
              imgPath={require("../../../../assets/images/red-soup.png")}
              ativo={refeicaoAtiva === "lanche_noite"}
              setAtivo={() =>
                setRefeicaoAtiva(
                  refeicaoAtiva === "lanche_noite" ? null : "lanche_noite",
                )
              }
            />
            <MealList
              alimentos={refeicoes.lanche_noite}
              abrirSubstitutos={abrirSubstitutos}
              removerAlimento={(id) => removerAlimento("lanche_noite", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("lanche_noite", id, quantidade)
              }
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.lanche_noite)} />
          </View>
          <View>
            <MealHeader
              nomeRef="Ceia"
              imgPath={require("../../../../assets/images/cereal-bar.png")}
              ativo={refeicaoAtiva === "ceia"}
              setAtivo={() =>
                setRefeicaoAtiva(refeicaoAtiva === "ceia" ? null : "ceia")
              }
            />
            <MealList
              alimentos={refeicoes.ceia}
              abrirSubstitutos={abrirSubstitutos}
              removerAlimento={(id) => removerAlimento("ceia", id)}
              atualizarQuantidade={(id, quantidade) =>
                atualizarQuantidade("ceia", id, quantidade)
              }
            />
            <MealSubtotal nutrientes={somaNutrientes(refeicoes.ceia)} />
          </View>
        </ScrollView>
      </View>
      <FoodSubstituteModal
        visible={alimentoSelecionado !== null}
        alimento={alimentoSelecionado}
        onClose={fecharSubstitutos}
      />
    </View>
  );
});
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Engloba todos os elementos presentes no meal bank
  container: {
    flex: 1,
    width: 655,
  },
  //Usado para distanciar os elementos dentro do scroll
  content: {
    gap: 20,
  },
  //Usado para determinar a área do scroll
  mealsArea: {
    height: 477,
    overflow: "hidden",
    marginTop: 12,
  },
});
