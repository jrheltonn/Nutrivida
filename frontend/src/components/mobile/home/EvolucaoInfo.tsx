import { StyleSheet, View, Text, Pressable, Image } from "react-native";
import { fonts } from "@/styles/fonts";
import { Ionicons } from "@expo/vector-icons";
import GraficoLinha from "./GraficoLinha";
import { RegistroPeso } from "@/telas/paciente/Home/home";

interface PesoProps {
    pesos: RegistroPeso[];
}

export default function EvolucaoInfo({pesos}: PesoProps) {
    const maisRecente = pesos.reduce(
        (latest, log) => (log.data > latest.data ? log : latest),
        pesos[0]
    )

    return (

        <View style={styles.container}>
            <View style={{flexDirection: 'row'}}>
                <Text style={styles.title}> Sua evolução </Text>
                <Text style={[styles.description, {marginLeft: 'auto'}]}> ver mais {'>'} </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
                <View style={styles.icone}>
                    <Image 
                        source={require('frontend/assets/images/balanca.png')} 
                        style={{width: 20, height: 20, }}
                    />
                </View>

                <View style={{flex: 1, flexDirection: 'column', marginRight: 'auto'}}>
                    <Text style={{fontSize: 12, marginTop: 10, fontFamily: fonts.regular, fontWeight: 'bold', color: '#817d7dff'}}> Peso atual </Text>
                    
                    <Text style={[styles.title, {marginLeft: 3}]}>{maisRecente.peso} kg</Text>
                    
                    <View style={{flexDirection: 'row', marginTop: 3}}>
                        <Ionicons name="arrow-down" size={15} color="#4b9256" style={{marginRight: 5}}/>                    
                        <Text style={[styles.title, {color: '#4b9256', fontSize: 11}]}>2,4 kg</Text>
                    </View>
                    
                    <Text style={[styles.description,{alignSelf: 'baseline'}]}>nos últimos 30 dias</Text>

                </View>
            </View>

            <GraficoLinha logs={pesos}/>

        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        width: '47%',
        height: 190,
        flexDirection: 'column',
        borderWidth: 2,
        borderColor: '#e6e6e6',
        borderRadius: 18,
        backgroundColor: '#fff',
        padding: 8,
        alignSelf: 'center',
        marginHorizontal: 'auto',
        marginBottom: 10,
        
    },
    
    title: {
        color: '#1b4332',
        fontSize: 14,
        fontWeight: 900,
        fontFamily: fonts.regular,
        textAlign: 'left',
    },

    description: {
        color: '#686363',
        fontSize: 9,
        fontWeight: 'medium',
        fontFamily: fonts.regular,
        alignSelf: 'center',
    },

    icone: {
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: '#E0F5E3',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 5,
        marginTop: 10
    },

});

