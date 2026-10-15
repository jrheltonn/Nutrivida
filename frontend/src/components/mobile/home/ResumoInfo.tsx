import { StyleSheet, View, Text } from "react-native";
import { fonts } from "@/styles/fonts";
import Svg, { Path } from 'react-native-svg';
import RefeicaoCard from "./RefeicaoCard";
import MacrosCard from "./MacrosCard";
import { Refeicao, Plano } from "@/telas/paciente/Home/home";
import MeiaLua from "./GraficoMeiaLua";

interface ResumoProps {
    refeicao: Refeicao[];
    plano: Plano;
}

export default function ResumoDeHoje({refeicao, plano}: ResumoProps ) {
    const totalProteinas = refeicao.reduce((sum, refeicaoAtual) => sum + (refeicaoAtual.proteina ?? 0), 0);
    const totalCarbos = refeicao.reduce((sum, refeicaoAtual) => sum + (refeicaoAtual.carbo ?? 0), 0);
    const totalGorduras = refeicao.reduce((sum, refeicaoAtual) => sum + (refeicaoAtual.gordura ?? 0), 0);
    const totalCalorias = refeicao.reduce((sum, refeicaoAtual) => sum + (refeicaoAtual.caloria ?? 0), 0);

    return (

        <View style={styles.container}>
            <View style={{flexDirection: 'row'}}>
                <Text style={styles.title}> Resumo de Hoje </Text>
                <Text style={[styles.description, {marginLeft: 'auto'}]}> Ver detalhes {'>'} </Text>
            </View>

            <MeiaLua value={totalCalorias} max={plano.caloriaMeta}/>

            <View style={{flexDirection: 'row', alignContent: 'space-evenly', alignSelf: 'center', marginTop: 7,}}>
                <MacrosCard tipo={'Proteínas'} meta={plano.proteinaMeta} total={totalProteinas} icone={require('frontend/assets/images/proteina.png')}/>
                <MacrosCard tipo={'Carboidratos'} meta={plano.carboMeta} total={totalCarbos} icone={require('frontend/assets/images/carbo.png')}/>
                <MacrosCard tipo={'Gorduras'} meta={plano.gorduraMeta} total={totalGorduras} icone={require('frontend/assets/images/gordura.png')}/>
            </View>

            <Text style={[styles.title, {fontSize: 12}]}> Calorias Por refeição </Text>

            <View style={{flexDirection: 'row', alignContent: 'space-evenly', alignSelf: 'center', marginTop: 7,}}>
                {refeicao.map((refeicaoItem) => (
                    <RefeicaoCard key={refeicaoItem.tipo} tipo={refeicaoItem.tipo} caloria={refeicaoItem.caloria} />

                ))}
            </View>

        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        width: '90%',
        height: 300,
        flexDirection: 'column',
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
        fontSize: 9,
        fontWeight: 'medium',
        fontFamily: fonts.regular,
        textAlign: 'left',
    },


});

