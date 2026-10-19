import { StyleSheet, View, Text, Image, type ImageSourcePropType } from "react-native";
import { fonts } from "@/styles/fonts";
import Svg, { Path } from 'react-native-svg';
import { Ionicons } from "@expo/vector-icons";

interface Macros {
    tipo: string;
    meta: number;
    total: number;
    icone: ImageSourcePropType;
}

export default function MacrosCard({tipo, meta, total, icone}: Macros) {

    return (

        <View style={styles.container}>

            <View style={{flexDirection: 'row'}}>
                <View style={styles.icones}>
                    <Image 
                        source={icone} 
                        style={{width: 20, height: 20, }}
                    />
                </View>
                <View style={{flexDirection: 'column'}}>
                    <Text style={styles.fonte}> {tipo} </Text>
                    <Text style={[styles.fonte, {fontSize: 13}]}> {total} g </Text>
                    <Text style={[styles.fonte, {fontSize: 7, color: '#686363'}]}> de {meta} g </Text>

                </View>
            </View>
           
           <View style={styles.barraFundo}>
                <View style={[styles.porcentagem, { width: `${Math.min((total / meta) * 100, 100)}%` }]}/>
           </View>
        
        </View>

    );
}

const styles = StyleSheet.create({

    container: {
        width: 100,
        height: 60,
        flexDirection: 'column',
        margin: 3,
        padding: 4,
        
    },

    icones: {
        width: 30,
        height: 30,
        borderRadius: 26,
        backgroundColor: '#E0F5E3',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 3,
    },

    fonte: {
        fontSize: 9,
        fontWeight: 'bold',
        fontFamily: fonts.regular,
        color: "#1b4332",
        marginRight: 'auto'
    },

    barraFundo: {
        width: '90%',
        height: 5,       
        borderRadius: 20,
        backgroundColor: '#E0F5E3',
        alignSelf: 'center',
        marginTop: 7,
    },

    porcentagem: {
        height: '100%',       
        borderRadius: 20,
        backgroundColor: "#52b788"
    },

});
