import { StyleSheet, View, Text, Pressable, Image } from "react-native";
import { fonts } from "@/styles/fonts";
import { Ionicons } from "@expo/vector-icons";
import { Hidratacao, Plano } from "@/telas/paciente/Home/home";
import { use, useState } from "react";

interface HidratacaoProps {
    total: Hidratacao;
    meta: Plano;
}

export default function HidratacaoInfo({total, meta}: HidratacaoProps) {
    const [valor, setValor] = useState(total.hidratacao);
    
    const addTotal = (quantia: number) => {
        setValor((prev) => prev + quantia);
    };

    return (

        <View style={styles.container}>
            <View style={{flexDirection: 'column'}}>
                <Text style={styles.title}> Hidratação </Text>
                <Image 
                    source={require('frontend/assets/images/garrafa.png')} 
                    style={{width: 90, height: 109}}
                />

            </View>

            <View style={{flexDirection: 'column', marginTop: 15, marginLeft: 10}}>
                <Text style={[styles.title, {fontSize: 19}]}> {valor} L </Text>
                <Text style={styles.description}> de {meta.hidratacaoMeta} L </Text>

                <View style={styles.barraFundo}>
                    <View style={[styles.porcentagem, {width: `${Math.min((valor/meta.hidratacaoMeta)*100, 100)}%`}]}/>
                </View>

                <Pressable
                    style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                    onPress={() => {
                        addTotal(0.25)
                    }}
                    accessibilityRole="button"
                    accessibilityLabel="Adicionar 250 ml"
                >
                    <Text style={[styles.description, {margin: 'auto'}]}> + 250 ml</Text>
                </Pressable>

            </View>

            <View style={{flexDirection: 'column', flex: 1, alignItems: 'flex-end', marginLeft: 'auto', marginRight: 5, }}>
                <Text style={[styles.description, {fontSize: 9}]}> Ver mais {'>'}</Text>
                
                <View style={styles.informativo}>
                    <Image 
                        source={require('frontend/assets/images/gota.png')} 
                        style={{width: 15, height: 15, marginVertical: 'auto', marginHorizontal: 5}}
                    />
                    <Text style={{fontSize: 8, alignSelf: 'center', textAlign: 'left', color: '#1b4332'}}> Faltam {Math.max(0, (meta.hidratacaoMeta-valor)).toFixed(1)} L para sua meta</Text>
                </View>

                <Pressable
                    style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                    onPress={() => {
                        addTotal(0.5)
                    }}
                    accessibilityRole="button"
                    accessibilityLabel="Adicionar 500 ml"
                >
                    <Text style={[styles.description, {margin: 'auto'}]}> + 500 ml</Text>
                </Pressable>

            </View>

        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        width: '90%',
        height: 140,
        flexDirection: 'row',
        borderWidth: 2,
        borderColor: '#e6e6e6',
        borderRadius: 18,
        backgroundColor: '#fff',
        marginHorizontal: 10,
        padding: 8,
        alignSelf: 'center',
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
        fontSize: 13,
        fontWeight: 'medium',
        fontFamily: fonts.regular,
        textAlign: 'left',
    },

    barraFundo: {
        width: 85,
        height: 6,       
        borderRadius: 20,
        backgroundColor: '#E0F5E3',
        alignSelf: 'center',
        marginTop: 7
    },

    porcentagem: {
        height: '100%',       
        borderRadius: 20,
        backgroundColor: "#52b788"
    },

    button: {
        width: 95,
        height: 35,
        backgroundColor: '#E0F5E3',
        borderRadius: 8,
        marginTop: 8,
    },

    buttonPressed: {
        backgroundColor: '#eee',
    },

    informativo: {
        width: 85,
        height: 40,
        backgroundColor: '#E0F5E3',
        borderRadius: 8,
        marginTop: 17,
        flexDirection: 'row',
        
    },

});

