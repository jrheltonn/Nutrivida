import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "@/components/mobile/buscaDeAlimentos/SearchBar";
import FoodItem from "@/components/mobile/buscaDeAlimentos/FoodItem";
import Navabar from "@/components/mobile/Navbarmob";
import ModalAlimento, { FoodDetails } from "@/components/mobile/buscaDeAlimentos/ModalDetalhesAlimento";
import { useEffect, useState } from "react";
import { fonts } from "@/styles/fonts";
import { buscarAlimentos } from "@/services/alimentos";


type Alimentoref = {
    id: number;
    nome: string;
    kcal: number;
    proteina: number;
    carb: number;
    gordura: number;
};
// mock de dados até a integração com a tabela TACO
// const foodsMock: FoodDetails[] = [
//     {nome: 'Iogurte Natural', grupoAlimentar: 'Leite e derivados', proteina: 4.10, carboidrato: 1.9, gordura: 3, calorias: 51},
//     {nome: 'Banana prata', grupoAlimentar: 'Frutas e derivados', proteina: 1.30, carboidrato: 26, gordura: 0.1, calorias: 98},
//     {nome: 'Ovo cozido', grupoAlimentar: 'Ovos e derivados', proteina: 13.3, carboidrato: 0.6, gordura: 9.5, calorias: 146},
//     {nome: 'Cenoura cozida', grupoAlimentar: 'Verduras, hortaliças e derivados', proteina: 0.8, carboidrato: 6.7, gordura: 0.2, calorias: 30},
//     {nome: 'Arroz integral', grupoAlimentar: 'Cereais e derivados', proteina: 2.6, carboidrato: 25.8, gordura: 1, calorias: 124},
// ]    


export default function BuscaDeAlimentos() {
    const [listaAlimentoSelecionado, setListaAlimentoSelecionado] = useState<Alimentoref[]>([]);
    const [alimnetoSelecionado, setAlimentoSelecionado] = useState<Alimentoref | null>(null);
    useEffect(() => {
        async function carregarAlimentos() {
            try {
                const dados = await buscarAlimentos();
                const alimentosFormatados = dados.map((alimento) => ({
                    id: alimento?.id_alimento?? '',
                    nome: alimento?.descricao.replaceAll(',','-')?? '',                    
                    kcal: alimento?.energia_kcal ?? 0,
                    proteina: alimento?.proteina_g ?? 0,
                    carb: alimento?.carboidratos_g ?? 0,
                    gordura: alimento?.lipidios_g ?? 0,
                }));

               

                setListaAlimentoSelecionado(alimentosFormatados)
            } catch (erro) {
                
                console.error("Erro ao carregar alimentos:", erro);
            }
        }
        carregarAlimentos();
    }, []);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const router = useRouter();

    function handleSearch(text: string) {

        setSearchTerm(text)
    }


    const filteredFoods = listaAlimentoSelecionado.filter(item => item.nome.toLocaleLowerCase().includes(searchTerm.toLowerCase()))
    const data = searchTerm === null ? listaAlimentoSelecionado : filteredFoods
    return (
        <SafeAreaView
            style={styles.container}
        >

            <ScrollView>
                <View style={styles.header}>
                    <Pressable
                        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                        onPress={() => router.replace("/paciente/diario")}
                        accessibilityRole="button"
                        accessibilityLabel="Voltar para o diário"
                    >
                        <Ionicons name="arrow-back" size={20} color="#333" />
                    </Pressable>

                    <Text style={styles.title}>
                        Busca de Alimentos
                    </Text>

                </View>

                <SearchBar onSearch={handleSearch} />

                <View style={styles.foodContainer}>
                    {data.map((food) => (
                        <FoodItem key={food.id} name={food.nome} onSelecionarAlimento={() => {
                            setAlimentoSelecionado(food);
                            setIsModalOpen(true);
                        }
                        } />

                    ))}
                </View>

                <ModalAlimento visible={isModalOpen} food={alimnetoSelecionado} onClose={() => setIsModalOpen(false)} />

            </ScrollView>

            <Navabar activeTab={"Diario"} />

        </SafeAreaView>
    );


}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFF',
        paddingHorizontal: 30,

    },

    header: {
        flexDirection: 'row',
        marginBottom: '4%',
        marginTop: '4%'
    },

    button: {
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonPressed: {
        backgroundColor: '#eee',
    },

    title: {
        paddingHorizontal: '8%',
        paddingVertical: 1,
        color: '#000000',
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: fonts.regular,
        marginLeft: 12,
    },

    foodContainer: {
        gap: 10,
        marginTop: 20,
        width: '100%',
    },


})

