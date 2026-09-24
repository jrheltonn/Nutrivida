import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Dashboard da Nutricionista</Text>
            <Text style={styles.subtitulo}>layout base... </Text>
            
            <Pressable onPress={() => router.push("/autenticacao")} style={styles.botao}>
                <Text style={styles.botaoTexto}>Entrar</Text>
            </Pressable>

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
        marginTop: 20,
        backgroundColor: '#2E8B57',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    botaoTexto: {
        color: '#fff',
        fontWeight: 'bold',
    },    
})