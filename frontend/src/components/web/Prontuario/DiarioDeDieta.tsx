import { StyleSheet, View, Text, ScrollView } from "react-native";
import { fonts } from "@/styles/fonts";
import { DiarioContainer } from "./diarioContainer";


export default function DiarioDeDieta() {

    return (

            <View style={styles.container}>
                
                <View style={{flexDirection: 'row'}}>
                    <Text style={styles.title}>Refeições de Hoje e Diário de Dieta</Text>
                    <Text style={[styles.description, {marginLeft:'auto'}]}>Meta: 1800 kcal    ·    </Text>
                    <Text style={[styles.description, {color: '#27ae60'}]}>800 kcal consumidas</Text>
                </View>

                <Text style={[styles.description, {marginBottom: 20}]}>Acompanhamento em tempo real baseado no plano prescrito</Text>

                <DiarioContainer refeicao={"Café da manhã"} hora={"07:30"} kcal={400} descricao={"Mamão papaia, aveia em flocos, ovos mexidos e café preto sem açúcar."} finalizado={true} />
                <DiarioContainer refeicao={"Lanche da manhã"} hora={'10:00'} kcal={400} descricao={"Mix de castanhas do pará e de caju."} finalizado={true} />
                <DiarioContainer refeicao={"Almoço"} hora={'13:00'} kcal={700} descricao={"Filé de peito de frango grelhado, arroz integral, feijão preto e salada verde."} finalizado={false} />

            </View>

    );
}

const styles = StyleSheet.create({
  
    container: {
        borderWidth: 1,
        borderColor: '#c6c6c6',
        backgroundColor: '#ffffffff',
        width: '95%',
        borderRadius: 18,
        alignSelf: 'center',
        marginTop: 40,
        padding: 20,
        flexDirection: 'column',
    },

    title: {
        fontSize: 18,
        fontFamily: fonts.semibold,
    },

    description: {
        fontSize: 17,
        color: '#707070',
        fontFamily: fonts.regular,
        marginTop: 5,
    },

});

