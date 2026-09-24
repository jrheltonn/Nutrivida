import { View, ScrollView, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import Cardsummary from "@/components/mobile/Cardsummary";


export default function Diario() {
    return (
        <SafeAreaView
            style={styles.container}
        >
            <ScrollView>

                {/*Botao de retorno (seta)*/}
                <TouchableOpacity>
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

                <Cardsummary
                kcal={1420}
                lipids={67}
                protein={140}
                carbs={82}
                />

                {/* <Image source={require("../../../assets/expo.icon/Assets/Almoco.svg")} style={{ width: 100, height: 100 }} /> */}

            </ScrollView>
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