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
import { fetchAutenticado, obterToken } from "@/services/autenticacao";
import { API_URL } from "@/config/api";

// mock de dados atÃƒÆ’Ã‚Â© a integraÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o com a tabela TACO
const foodsMock: FoodDetails[] = [
    {nome: 'Iogurte Natural', grupoAlimentar: 'Leite e derivados', proteina: 4.10, carboidrato: 1.9, gordura: 3, calorias: 51},
    {nome: 'Banana prata', grupoAlimentar: 'Frutas e derivados', proteina: 1.30, carboidrato: 26, gordura: 0.1, calorias: 98},
    {nome: 'Ovo cozido', grupoAlimentar: 'Ovos e derivados', proteina: 13.3, carboidrato: 0.6, gordura: 9.5, calorias: 146},
    {nome: 'Cenoura cozida', grupoAlimentar: 'Verduras, hortaliÃƒÆ’Ã‚Â§as e derivados', proteina: 0.8, carboidrato: 6.7, gordura: 0.2, calorias: 30},
    {nome: 'Arroz integral', grupoAlimentar: 'Cereais e derivados', proteina: 2.6, carboidrato: 25.8, gordura: 1, calorias: 124},
]    


export default function BuscaDeAlimentos() {
const [alimentoSelecionado, setAlimentoSelecionado] = useState<FoodDetails | null>(null);
const [isModalOpen, setIsModalOpen] = useState(false);
const [searchTerm,setSearchTerm] = useState('');
console.log(searchTerm.length)
   const router = useRouter();

   function handleSearch(text:string ){
       
        setSearchTerm(text)
   }
  

   const filteredFoods = foodsMock.filter(item=>item.nome.toLocaleLowerCase().includes(searchTerm.toLowerCase()))
   const data = searchTerm === null ?   foodsMock : filteredFoods

   useEffect(() => {
    const controller = new AbortController();
    const timeoutid = setTimeout(() => controller.abort(), 5000);

    fetchAutenticado(API_URL, { signal: controller.signal })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Erro na requisiÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o");
            }
            const texto = response.text();
            console.log("Resposta do backend:", texto);
        })
        .catch((error) => {
            if(error.name === "AbortError" && error instanceof Error) {
                console.error("Erro: A requisiÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o demorou mais de 5 segundos e foi abortada.");
            } else {
                console.error("Erro ao fazer a requisiÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o:", error);
            }
        })
        .finally(() => {
            clearTimeout(timeoutid);
        });
    }, []);

    return(
        <SafeAreaView
            style={styles.container}
        >

        <ScrollView>
            <View style={styles.header}>
                <Pressable
                    style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                    onPress={() => router.replace("/paciente/diario")}
                    accessibilityRole="button"
                    accessibilityLabel="Voltar para o diÃƒÆ’Ã‚Â¡rio"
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
                    <FoodItem key={food.nome} name={food.nome} onSelecionarAlimento={() => {
                            setAlimentoSelecionado(food);
                            setIsModalOpen(true);
                        }
                    } />

                ))}
            </View> 

            <ModalAlimento visible={isModalOpen} food={alimentoSelecionado} onClose={() => setIsModalOpen(false)}/>

        </ScrollView>

        <Navabar activeTab={"Diario"}/>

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
