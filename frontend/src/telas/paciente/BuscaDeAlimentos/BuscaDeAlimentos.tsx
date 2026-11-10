import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Alert,
    View,
    Text,
    ScrollView,
    StyleSheet,
    Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "@/components/mobile/buscaDeAlimentos/SearchBar";
import FoodItem from "@/components/mobile/buscaDeAlimentos/FoodItem";
import Navabar from "@/components/mobile/Navbarmob";
import ModalAlimento from "@/components/mobile/buscaDeAlimentos/ModalDetalhesAlimento";
import { useEffect, useState } from "react";
import { fonts } from "@/styles/fonts";
import { buscarAlimentos } from "@/services/alimentos";
import { registrarConsumo, type TipoRefeicao } from "@/services/consumo";
import { dataLocalISO } from "@/utils/data";

type Alimentoref = {
    id: number;
    nome: string;
    kcal: number;
    proteina: number;
    carb: number;
    gordura: number;
};

const TIPOS_REFEICAO: TipoRefeicao[] = [
    "cafe_da_manha",
    "almoco",
    "lanche",
    "jantar",
];

function ehTipoRefeicao(valor: string | undefined): valor is TipoRefeicao {
    return TIPOS_REFEICAO.includes(valor as TipoRefeicao);
}

export default function BuscaDeAlimentos() {
    const router = useRouter();
    const { refeicao } = useLocalSearchParams<{ refeicao?: string }>();
    const tipoRefeicao: TipoRefeicao = ehTipoRefeicao(refeicao)
        ? refeicao
        : "cafe_da_manha";

    const [listaAlimentoSelecionado, setListaAlimentoSelecionado] = useState<
        Alimentoref[]
    >([]);
    const [alimentoSelecionado, setAlimentoSelecionado] =
        useState<Alimentoref | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [salvando, setSalvando] = useState(false);

    useEffect(() => {
        async function carregarAlimentos() {
            try {
                const dados = await buscarAlimentos();
                const alimentosFormatados = dados.map((alimento) => ({
                    id: alimento?.id_alimento ?? 0,
                    nome: alimento?.descricao.replaceAll(",", " ") ?? "",
                    kcal: alimento?.energia_kcal ?? 0,
                    proteina: alimento?.proteina_g ?? 0,
                    carb: alimento?.carboidratos_g ?? 0,
                    gordura: alimento?.lipidios_g ?? 0,
                }));

                setListaAlimentoSelecionado(alimentosFormatados);
            } catch (erro) {
                console.error("Erro ao carregar alimentos:", erro);
            }
        }

        carregarAlimentos();
    }, []);

    const filteredFoods = listaAlimentoSelecionado.filter((item) =>
        item.nome.toLocaleLowerCase().includes(searchTerm.toLowerCase()),
    );

    const handleAdicionar = async (gramas: number) => {
        if (!alimentoSelecionado || salvando) {
            return;
        }

        if (gramas <= 0) {
            Alert.alert(
                "Quantidade inválida",
                "Informe uma quantidade maior que zero.",
            );
            return;
        }

        setSalvando(true);

        try {
            await registrarConsumo({
                data_consumo: dataLocalISO(),
                tipo_refeicao: tipoRefeicao,
                itens: [
                    {
                        id_alimento: alimentoSelecionado.id,
                        quantidade_g: gramas,
                    },
                ],
            });

            setIsModalOpen(false);
            setAlimentoSelecionado(null);

            if (router.canGoBack()) {
                router.back();
            } else {
                router.replace("/paciente/diario");
            }
        } catch (erro) {
            Alert.alert(
                "Erro",
                erro instanceof Error
                    ? erro.message
                    : "Não foi possível adicionar o alimento.",
            );
        } finally {
            setSalvando(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                <View style={styles.header}>
                    <Pressable
                        style={({ pressed }) => [
                            styles.button,
                            pressed && styles.buttonPressed,
                        ]}
                        onPress={() => {
                            if (router.canGoBack()) {
                                router.back();
                            } else {
                                router.replace("/paciente/diario");
                            }
                        }}
                        accessibilityRole="button"
                        accessibilityLabel="Voltar para o diário"
                    >
                        <Ionicons name="arrow-back" size={20} color="#333" />
                    </Pressable>

                    <Text style={styles.title}>Busca de Alimentos</Text>
                </View>

                <SearchBar onSearch={setSearchTerm} />

                <View style={styles.foodContainer}>
                    {filteredFoods.map((food) => (
                        <FoodItem
                            key={food.id}
                            name={food.nome}
                            onSelecionarAlimento={() => {
                                setAlimentoSelecionado(food);
                                setIsModalOpen(true);
                            }}
                        />
                    ))}
                </View>

                <ModalAlimento
                    key={`${alimentoSelecionado?.id ?? "fechado"}-${isModalOpen}`}
                    visible={isModalOpen}
                    food={alimentoSelecionado}
                    onClose={() => {
                        setIsModalOpen(false);
                        setAlimentoSelecionado(null);
                    }}
                    onInclude={handleAdicionar}
                    carregando={salvando}
                />
            </ScrollView>

            <Navabar activeTab={"Diario"} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFF",
        paddingHorizontal: 30,
    },

    header: {
        flexDirection: "row",
        marginBottom: "4%",
        marginTop: "4%",
    },

    button: {
        justifyContent: "center",
        alignItems: "center",
    },

    buttonPressed: {
        backgroundColor: "#eee",
    },

    title: {
        paddingHorizontal: "8%",
        paddingVertical: 1,
        color: "#000000",
        fontSize: 24,
        fontWeight: "bold",
        fontFamily: fonts.regular,
        marginLeft: 12,
    },

    foodContainer: {
        gap: 10,
        marginTop: 20,
        width: "100%",
    },
});
