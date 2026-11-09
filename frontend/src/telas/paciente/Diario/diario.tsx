import { View, ScrollView, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import Cardsummary from "@/components/mobile/componentsDiario/Cardsummary";
import Card from "@/components/mobile/componentsDiario/Card";
import Navbar from "@/components/mobile/Navbarmob";
import { fetchAutenticado } from "@/services/autenticacao";
import { useEffect } from "react";
import { API_URL } from "@/config/api";



export default function Diario() {
    const router = useRouter();
    const hoje = new Date();

    const dataFormatada = hoje.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
    });
    useEffect(() => {
        const controller = new AbortController();
        const timeoutid = setTimeout(() => controller.abort(), 5000);

        fetchAutenticado(API_URL, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Erro na requisição");
                }
                const texto = response.text();
                console.log("Resposta do backend:", texto);
            })
            .catch((error) => {
                if(error.name === "AbortError" && error instanceof Error) {
                    console.error("Erro: A requisi demorou mais de 5 segundos e foi abortada.");
                } else {
                    console.error("Erro ao fazer a requisição:", error);
                }
            })
            .finally(() => {
                clearTimeout(timeoutid);
            });
    }, []);

    return (
        <SafeAreaView
            style={styles.container}
        >

            <ScrollView>

                {/*Botao de retorno (seta)*/}
                <TouchableOpacity onPress={() => router.push("/")}>
                    <Ionicons name="arrow-back" size={35} color={'#D9D9D9'} paddingVertical={5} paddingHorizontal={1} />
                </TouchableOpacity>


                {/* Titulo e subtitulo  */}
                <Text style={styles.title}>
                    Diário Alimentar
                </Text>

                <Text style={styles.subtitle}>
                    Registre suas refeições aqui e
                    acompanhe seu resultado aqui
                </Text>

                {/*Caixa com a data */}

                <View style={styles.databox}>
                    <Text >Hoje, {dataFormatada}</Text>
                </View>
                {/*Card de resumo  */}
                <Cardsummary
                    kcal={1420}
                    lipids={67}
                    protein={140}
                    carbs={82}
                />




                {/*Cards das refeições */}
                <Card
                    kcal={200}
                    lipids={6}
                    protein={30}
                    carbs={24}
                    icon={require("@/assets/expo.icon/Assets/Cafe.svg")}
                    time="8:00"
                    meal="Café da manhã"
                    itensRegistrados={[
                        {
                            nome: "Arroz",
                            porcao: "1 porção (100g)",
                            kcal: 130,
                            proteina: 3,
                            carbs: 28,
                            gordura: 3,
                        }
                    ]}
                />
                <Card
                    kcal={1200}
                    lipids={6}
                    protein={30}
                    carbs={24}
                    icon={require("@/assets/expo.icon/Assets/Almoco.svg")}
                    time="12:00"
                    meal="Almoço"
                />

                <Card
                    kcal={200}
                    lipids={6}
                    protein={30}
                    carbs={24}
                    icon={require("@/assets/expo.icon/Assets/Lanche.svg")}
                    time="16:00"
                    meal="Lanche"
                />

                <Card
                    kcal={200}
                    lipids={6}
                    protein={30}
                    carbs={24}
                    icon={require("@/assets/expo.icon/Assets/Jantar.svg")}
                    time="20:00"
                    meal="Jantar"
                />




            </ScrollView>
            <Navbar activeTab="Diario" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFF',

    },
    title: {
        paddingHorizontal: 20,
        paddingVertical: 3,
        color: '#000000',
        fontSize: 24,
        fontWeight: 'bold',


    },
    subtitle: {
        paddingHorizontal: 20,
        fontSize: 12,
        color: '#686363',
    },

    databox: {
        borderBlockColor: '#414346',
        width: '50%',
        paddingHorizontal: 5,
        borderWidth: 1,
        marginLeft: 20,
        borderRadius: 37,
        marginTop: 30


    },

    addFoodButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: 6,
        marginLeft: 20,
        marginTop: 12,
        paddingVertical: 7,
        paddingHorizontal: 10,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        backgroundColor: '#F3F4F6',
    },
    addFoodButtonText: {
        color: '#4B5563',
        fontSize: 12,
        fontWeight: '500',
    },

    reviewbox: {


    }

})