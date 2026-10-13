import { StyleSheet, View, Text, Image, ImageSourcePropType } from "react-native";
import { fonts } from "@/styles/fonts";

interface RefeicaoProps {
    tipo: string;
    caloria: number;
}

const iconesRefeicao: Record<string, ImageSourcePropType> = {
    'Café da manhã': require('frontend/assets/images/cafe.png'),
    'Almoço': require('frontend/assets/images/almoco.png'),
    'Lanche': require('frontend/assets/images/maca.png'),
    'Jantar': require('frontend/assets/images/jantar.png'),
    'Ceia': require('frontend/assets/images/ceia.png'),
};


export default function RefeicaoCard({tipo, caloria}: RefeicaoProps) {
    const icone = iconesRefeicao[tipo];

    return (

        <View style={styles.container}>
            <Image 
                source={icone} 
                style={{width: 18, height: 18, marginBottom: 3}}
            />
            <Text style={styles.fonte}> {tipo} </Text>
            <Text style={[styles.fonte, {fontSize: 10, fontWeight: 'bold'}]}> {caloria} kcal </Text>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        height: 55,
        width: 55,
        flexDirection: 'column',
        margin: 4,
        backgroundColor: "#E0F5E3",
        borderRadius: 8,
        alignItems: 'center',
        padding: 2,
        flex: 1,
        justifyContent: 'center'

    },

    fonte: {
        fontSize: 7,
        fontWeight: 'medium',
        fontFamily: fonts.regular,
        color: "#686363",
    }

});

