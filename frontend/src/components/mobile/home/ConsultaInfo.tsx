import { StyleSheet, View, Text, Pressable, Image } from "react-native";
import { fonts } from "@/styles/fonts";
import { Ionicons } from "@expo/vector-icons";
import type { ProximaConsulta } from "@/types/paciente";

interface ConsultaProps {
    consulta: ProximaConsulta | null;
}

export default function ConsultaInfo({ consulta }: ConsultaProps) {

    if (consulta === null) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Próxima consulta</Text>

                <View style={styles.emptyContent}>
                    <View style={styles.icone}>
                        <Image
                            source={require("@/assets/images/calendario.png")}
                            style={{ width: 20, height: 20 }}
                        />
                    </View>
                    <Text style={styles.emptyText}>Nenhuma consulta agendada</Text>
                    <Text style={styles.description}>Quando houver, ela aparecerá aqui.</Text>
                </View>
            </View>
        );
    }
    return (

        <View style={styles.container}>
            <Text style={styles.title}>Próxima consulta</Text>

            <View style={{ flex: 1, flexDirection: 'row', marginTop: 10 }}>
                <View style={styles.icone}>
                    <Image
                        source={require('@/assets/images/calendario.png')}
                        style={{ width: 20, height: 20, }}
                    />
                </View>

                <View style={{ flex: 1, flexDirection: 'column' }}>
                    <Text style={[styles.title, { fontSize: 11 }]}>{consulta.dia} de {consulta.mes} de {consulta.ano}</Text>
                    <Text style={styles.description}>{consulta.horario}</Text>
                </View>
            </View>

            <View style={{ flex: 1, flexDirection: 'row', marginTop: 0 }}>
                <View style={styles.fotoNutri}>
                    <Image
                        source={require('@/assets/images/fotoNutri.png')}
                        style={{ width: '100%', height: '100%', }}
                    />
                </View>
                <View style={{ flex: 1, flexDirection: 'column' }}>
                    <Text style={[styles.title, { fontSize: 11 }]}>Dra. {consulta.nomeNutri}</Text>
                    <Text style={styles.description}>Nutricionista</Text>
                    <Text style={styles.description}>CRN: {consulta.crn}</Text>

                </View>
            </View>

            <Pressable
                style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                onPress={() => {

                }}
                accessibilityRole="button"
                accessibilityLabel="Ver detalhes da consulta"
            >
                <Text style={[styles.title, { margin: 'auto', fontSize: 12 }]}>Ver detalhes {'>'}</Text>
            </Pressable>

        </View>

    );
}

const styles = StyleSheet.create({


    emptyContent: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
    },
    emptyText: {
        color: "#1b4332",
        fontSize: 12,
        fontWeight: "700",
        fontFamily: fonts.regular,
        textAlign: "center",
    },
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
        fontSize: 11,
        fontWeight: 'bold',
        fontFamily: fonts.regular,
        textAlign: 'left',
    },

    icone: {
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: '#E0F5E3',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 5,
    },

    fotoNutri: {
        width: 32,
        height: 32,
        borderRadius: 26,
        backgroundColor: '#D8F3DC',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 5,
        marginTop: 4
    },

    button: {
        width: '92%',
        height: 35,
        backgroundColor: '#D8F3DC',
        borderRadius: 8,
        marginTop: 8,
        alignSelf: 'center'
    },

    buttonPressed: {
        backgroundColor: '#eee',
    },

});
