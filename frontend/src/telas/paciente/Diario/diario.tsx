import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { ImageSource } from "expo-image";
import Cardsummary from "@/components/mobile/componentsDiario/Cardsummary";
import Card from "@/components/mobile/componentsDiario/Card";
import type { FoodList } from "@/components/mobile/componentsDiario/ExpandedFoodList";
import Navbar from "@/components/mobile/Navbarmob";
import {
    buscarConsumosDoDia,
    removerItemConsumo,
    type ConsumoApi,
    type TipoRefeicao,
} from "@/services/consumo";
import { dataLocalISO } from "@/utils/data";

type RefeicaoConfig = {
    tipo: TipoRefeicao;
    titulo: string;
    horario: string;
    icone: ImageSource;
};

type ItemDiario = FoodList & {
    id_alimento: number;
};

const REFEICOES: RefeicaoConfig[] = [
    {
        tipo: "cafe_da_manha",
        titulo: "Café da manhã",
        horario: "08:00",
        icone: require("@/assets/expo.icon/Assets/Cafe.svg"),
    },
    {
        tipo: "almoco",
        titulo: "Almoço",
        horario: "12:00",
        icone: require("@/assets/expo.icon/Assets/Almoco.svg"),
    },
    {
        tipo: "lanche",
        titulo: "Lanche",
        horario: "16:00",
        icone: require("@/assets/expo.icon/Assets/Lanche.svg"),
    },
    {
        tipo: "jantar",
        titulo: "Jantar",
        horario: "20:00",
        icone: require("@/assets/expo.icon/Assets/Jantar.svg"),
    },
];

function numero(valor: number | string | null | undefined): number {
    const convertido = Number(valor ?? 0);
    return Number.isFinite(convertido) ? convertido : 0;
}

function arredondarMacro(valor: number): number {
    return Number(valor.toFixed(1));
}

export default function Diario() {
    const router = useRouter();
    const [dataReferencia] = useState(() => new Date());

    const dataFormatada = dataReferencia.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
    });
    const dataISO = dataLocalISO(dataReferencia);

    const [consumos, setConsumos] = useState<ConsumoApi[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    const carregar = useCallback(async () => {
        setCarregando(true);
        try {
            const dados = await buscarConsumosDoDia(dataISO);
            setConsumos(dados);
            setErro(null);
        } catch (error) {
            setErro(
                error instanceof Error
                    ? error.message
                    : "Erro ao carregar o diário",
            );
        } finally {
            setCarregando(false);
        }
    }, [dataISO]);

    useFocusEffect(
        useCallback(() => {
            void carregar();
        }, [carregar]),
    );

    const itensDaRefeicao = (tipo: TipoRefeicao) => {
        const consumo = consumos.find(
            (consumo) => consumo.tipo_refeicao === tipo,
        );

        const itens: ItemDiario[] = (consumo?.item_consumido ?? []).map(
            (item) => {
                const quantidade = numero(item.quantidade_g);
                const alimento = item.alimento;

                return {
                    id_alimento: item.id_alimento,
                    nome: alimento?.descricao ?? "Alimento",
                    porcao: `${quantidade.toLocaleString("pt-BR", {
                        maximumFractionDigits: 1,
                    })} g`,
                    kcal: Math.round(
                        (numero(alimento?.energia_kcal) * quantidade) / 100,
                    ),
                    proteina: arredondarMacro(
                        (numero(alimento?.proteina_g) * quantidade) / 100,
                    ),
                    carbs: arredondarMacro(
                        (numero(alimento?.carboidratos_g) * quantidade) / 100,
                    ),
                    gordura: arredondarMacro(
                        (numero(alimento?.lipidios_g) * quantidade) / 100,
                    ),
                };
            },
        );

        return { consumo, itens };
    };

    const resumo = REFEICOES.reduce(
        (totais, refeicao) => {
            const { itens } = itensDaRefeicao(refeicao.tipo);

            for (const item of itens) {
                totais.kcal += item.kcal;
                totais.protein += item.proteina;
                totais.carbs += item.carbs;
                totais.lipids += item.gordura;
            }

            return totais;
        },
        { kcal: 0, protein: 0, carbs: 0, lipids: 0 },
    );

    const removerItem = async (tipo: TipoRefeicao, idAlimento: number) => {
        const { consumo } = itensDaRefeicao(tipo);

        if (!consumo) {
            return;
        }

        try {
            await removerItemConsumo(consumo.id_consumo, idAlimento);
            await carregar();
        } catch (error) {
            setErro(
                error instanceof Error
                    ? error.message
                    : "Erro ao remover o alimento",
            );
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                {/*Botao de retorno (seta)*/}
                <TouchableOpacity onPress={() => router.push("/")}>
                    <Ionicons
                        name="arrow-back"
                        size={35}
                        color={"#D9D9D9"}
                        paddingVertical={5}
                        paddingHorizontal={1}
                    />
                </TouchableOpacity>

                {/* Titulo e subtitulo  */}
                <Text style={styles.title}>Diário Alimentar</Text>

                <Text style={styles.subtitle}>
                    Registre suas refeições aqui e acompanhe seu resultado aqui
                </Text>

                {/*Caixa com a data */}
                <View style={styles.databox}>
                    <Text>Hoje, {dataFormatada}</Text>
                </View>

                {/*Card de resumo  */}
                <Cardsummary
                    kcal={Math.round(resumo.kcal)}
                    lipids={Math.round(resumo.lipids)}
                    protein={Math.round(resumo.protein)}
                    carbs={Math.round(resumo.carbs)}
                />

                {carregando && (
                    <ActivityIndicator
                        style={styles.loading}
                        color="#2D6A4F"
                    />
                )}

                {erro && <Text style={styles.erro}>{erro}</Text>}

                {/*Cards das refeições */}
                {REFEICOES.map((refeicao) => {
                    const { itens } = itensDaRefeicao(refeicao.tipo);

                    const totaisRefeicao = itens.reduce(
                        (totais, item) => {
                            totais.kcal += item.kcal;
                            totais.protein += item.proteina;
                            totais.carbs += item.carbs;
                            totais.lipids += item.gordura;
                            return totais;
                        },
                        { kcal: 0, protein: 0, carbs: 0, lipids: 0 },
                    );

                    return (
                        <Card
                            key={refeicao.tipo}
                            refeicao={refeicao.tipo}
                            kcal={Math.round(totaisRefeicao.kcal)}
                            lipids={Math.round(totaisRefeicao.lipids)}
                            protein={Math.round(totaisRefeicao.protein)}
                            carbs={Math.round(totaisRefeicao.carbs)}
                            icon={refeicao.icone}
                            time={refeicao.horario}
                            meal={refeicao.titulo}
                            itensRegistrados={itens}
                            onDeleteItem={(index) => {
                                const item = itens[index];

                                if (item) {
                                    void removerItem(
                                        refeicao.tipo,
                                        item.id_alimento,
                                    );
                                }
                            }}
                        />
                    );
                })}
            </ScrollView>
            <Navbar activeTab="Diario" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFF",
    },
    title: {
        paddingHorizontal: 20,
        paddingVertical: 3,
        color: "#000000",
        fontSize: 24,
        fontWeight: "bold",
    },
    subtitle: {
        paddingHorizontal: 20,
        fontSize: 12,
        color: "#686363",
    },
    databox: {
        borderColor: "#414346",
        width: "50%",
        paddingHorizontal: 5,
        borderWidth: 1,
        marginLeft: 20,
        borderRadius: 37,
        marginTop: 30,
    },
    loading: {
        marginTop: 16,
    },
    erro: {
        marginHorizontal: 20,
        marginTop: 12,
        color: "#B91C1C",
        fontSize: 13,
    },
    addFoodButton: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        marginLeft: 20,
        marginTop: 12,
        paddingVertical: 7,
        paddingHorizontal: 10,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        backgroundColor: "#F3F4F6",
    },
    addFoodButtonText: {
        color: "#4B5563",
        fontSize: 12,
        fontWeight: "500",
    },
    reviewbox: {},
});
