import { Image, StyleSheet, Text, View } from "react-native";
import type { ImageSourcePropType } from "react-native";
import type { RefeicaoDietaApi } from "@/services/dietas";
import type { AlimentoBanco } from "@/services/alimentos";

interface CardRefeicaoProps {
  refeicao: RefeicaoDietaApi;
  alimentos: Map<number, AlimentoBanco>;
}

const NOMES: Record<string, string> = {
  cafe_da_manha: "Café da manhã",
  brunch: "Brunch",
  almoco: "Almoço",
  lanche_da_tarde: "Lanche da tarde",
  jantar: "Jantar",
  lanche_da_noite: "Lanche da noite",
  ceia: "Ceia",
};

const ICONES: Record<string, ImageSourcePropType> = {
  cafe_da_manha: require("@/assets/images/flat-white.png"),
  brunch: require("@/assets/images/brunch.png"),
  almoco: require("@/assets/images/chicken-biryani.png"),
  lanche_da_tarde: require("@/assets/images/lanche_tarde.png"),
  jantar: require("@/assets/images/fried-rice.png"),
  lanche_da_noite: require("@/assets/images/lanche_tarde.png"),
  ceia: require("@/assets/images/red-soup.png"),
};


function porcao(valorPor100g: number | null | undefined, quantidade: number) {
  return ((valorPor100g ?? 0) * quantidade) / 100;
}

function formatar(valor: number, casas = 1) {
  return valor.toFixed(casas).replace(".", ",").replace(/,0$/, "");
}

export default function CardRefeicao({ refeicao, alimentos }: CardRefeicaoProps) {
  const itens = refeicao.itens.map((item) => {
    const alimento = alimentos.get(item.alimento_id);
    const quantidade = Number(item.quantidade);
    return {
      id: item.id,
      nome: alimento?.descricao ?? "Alimento não encontrado",
      quantidade,
      kcal: porcao(alimento?.energia_kcal, quantidade),
      carb: porcao(alimento?.carboidratos_g, quantidade),
      prot: porcao(alimento?.proteina_g, quantidade),
      lip: porcao(alimento?.lipidios_g, quantidade),
    };
  });

  const totalKcal = itens.reduce((soma, item) => soma + item.kcal, 0);

  return (
    <View>
      <View style={styles.nomeRefeicao}>
        <Image
          source={ICONES[refeicao.tipo] ?? ICONES.cafe_da_manha}
          style={styles.icone}
        />

        <Text style={styles.textRefeicao}>
          {NOMES[refeicao.tipo] ?? refeicao.tipo}
          
        </Text>

        <Text style={styles.textKcal}>{refeicao.horario ? `    ${refeicao.horario.slice(0, 5)}` : ""}</Text>
      </View>

      {itens.map((item) => (
        <View key={item.id} style={styles.containerItens}>
          <View style={styles.colunaItem}>
            <Text style={styles.textRefeicao}>{item.nome}</Text>
            <Text style={styles.descricao}>
              C: {formatar(item.carb)}g  •  P: {formatar(item.prot)}g  •  L:{" "}
              {formatar(item.lip)}g  •  {formatar(item.kcal, 0)}kcal
            </Text>
          </View>
          <Text style={styles.textQuantidade}>{formatar(item.quantidade)} g</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  nomeRefeicao: {
    backgroundColor: "#D8F3DC",
    width: "93%",
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    marginTop: 15,
  },
  textRefeicao: {
    fontSize: 16,
  },
  textKcal: {
    fontSize: 16,
    color: "#6b6b6b",
    marginLeft: "auto",
  },
  icone: {
    width: 20,
    height: 20,
    resizeMode: "contain",
    marginRight: 10,
  },
  containerItens: {
    paddingVertical: 3,
    paddingHorizontal: 15,
    marginHorizontal: 20,
    marginBottom: 10,
    flexDirection: "row",
    borderWidth: 1.6,
    borderColor: "#c5c5c5",
    borderRadius: 16,
    alignItems: "center",
  },
  colunaItem: {
    flexDirection: "column",
    flexShrink: 1,
  },
  descricao: {
    fontSize: 12,
    color: "#525252",
  },
  textQuantidade: {
    fontSize: 18,
    marginLeft: "auto",
    paddingLeft: 8,
    color: "#333232ff"
  },
});
