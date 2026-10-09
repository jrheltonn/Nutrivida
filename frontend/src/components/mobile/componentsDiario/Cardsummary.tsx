import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";

type CardsummaryProps = {
    kcal: number;
    protein: number;
    carbs: number;
    lipids: number;
}

export default function Cardsummary({
    kcal,
    protein,
    carbs,
    lipids,
}: CardsummaryProps) {
    return (
        <View style={styles.cardbox}>
            <Text style={styles.titlecard}>Consumido hoje</Text>

            {/* Valor em Kcal formatado */}
            <Text style={styles.kcalText}>{kcal.toLocaleString("pt-BR")} kcal</Text>

            {/* Imagem da planta */}
            <Image source={require("@/assets/images/planta2.png")} style={styles.image} />
            <View style={styles.container}>
                {/* Bloco do P (Proteína) */}
                <View style={styles.block}>
                    <Image source={require("@/assets/images/P.png")} style={{ width: 15, height: 15 }} />
                    <Text style={{marginLeft:2}}>{protein}g</Text>
                </View>

                {/* Bloco do C (Carboidrato) */}
                <View style={styles.block}>
                    <Image source={require("@/assets/images/C.png")} style={{ width: 15, height: 15 }} />
                    <Text style={{marginLeft:2}}>{carbs}g</Text>
                </View>

                {/* Bloco do L (Lipídios/Gordura) */}
                <View style={styles.block}>
                    <Image source={require("@/assets/images/L.png")} style={{ width: 15, height: 15 }} />
                    <Text style={{marginLeft:2}}>{lipids}g</Text>
                </View>

            </View>
        </View>
    );
}






const styles = StyleSheet.create({
    cardbox: {
        backgroundColor: '#D8F3DC',
        minWidth: '80%',
        marginLeft: 10,
        marginRight: 20,
        borderRadius: 30,
        marginTop: 10,
        paddingVertical: 10,
        paddingHorizontal:12,
        position: 'relative'
    },

    titlecard: {

        fontSize: 14,
        color: "#000000",
        fontWeight: "bold",

    },
    image: {
        width: 80,
        height: 60,
        position: 'absolute',
        right: 25,
        top: 15,
    },

    block: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFF',
        width: '20%',
        borderRadius: 16,
       
    },

    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 5,
         marginHorizontal: 5

    },
    kcalText: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#000000",
        marginVertical: 4,
        marginHorizontal: 12,
    },


});