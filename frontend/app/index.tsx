import { View, Text, StyleSheet } from "react-native";

export default function Home() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Dashboard da Nutricionista</Text>
            <Text style={styles.subtitulo}>layout base... </Text>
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
    }
})