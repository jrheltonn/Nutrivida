import { View, ScrollView, Text, StyleSheet, TouchableOpacity } from "react-native";
import {  useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import Cardsummary from "@/components/mobile/Cardsummary";
import Card from "@/components/mobile/Card";
import Navabar from "@/components/mobile/Navbarmob";

 


export default function Diario() {
   const router = useRouter();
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
                    <Text >Hoje, 08 de setembro</Text>
                </View>
                {/*Card de resumo  */}
                <Cardsummary
                    kcal={1420}
                    lipids={67}
                    protein={140}
                    carbs={82}
                />

                {/*Cards das refeiçoes */}
                <Card
                    kcal={200}
                    lipids={6}
                    protein={30}
                    carbs={24}
                    icon={require("@/assets/expo.icon/Assets/Cafe.svg")}
                    time="8:00"
                    meal="Café da manhã"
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
            <Navabar/>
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

    reviewbox: {


    }

})