import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Dashboard da Nutricionista</Text>
            <Text style={styles.subtitulo}>layout base... </Text>

            <TouchableOpacity 
            style={styles.botao}
            onPress={()=>{
                router.push("/paciente/diario")
            }}
            >
                <Text>Ir para Diario</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2E8B57',
    },
    subtitulo: {
        fontSize: 16,
        color: '#666',
        marginTop: 10,
    },
    botao: {
        backgroundColor: '#2E8B57',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
})
