import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "@/components/mobile/Navbarmob";
import { fonts } from "@/styles/fonts";
import ResumoDeHoje from "@/components/mobile/home/ResumoInfo";
import HidratacaoInfo from "@/components/mobile/home/HidratacaoInfo";
import EvolucaoInfo from "@/components/mobile/home/EvolucaoInfo";
import ConsultaInfo from "@/components/mobile/home/ConsultaInfo";
import { fetchAutenticado, obterToken } from "@/services/autenticacao";
import { useEffect } from "react";

export interface Paciente {
  nome: string;
  icone: string;
}

export interface RegistroPeso {
  peso: number;
  data: string;
}

export interface Refeicao {
  tipo: string;
  carbo: number;
  proteina: number;
  gordura: number;
  caloria: number;
}

export interface Hidratacao {
  hidratacao: number;
}

export interface Plano {
  carboMeta: number;
  proteinaMeta: number;
  gorduraMeta: number;
  caloriaMeta: number;
  hidratacaoMeta: number;
}

export interface ProximaConsulta {
  nomeNutri: string;
  crn: string;
  iconeNutri: string;
  horario: string;
  dia: string;
  mes: string;
  ano: string;
}

const pacienteMock: Paciente = {nome: 'Ana', icone: ''}
const refeicaoMock: Refeicao[] = [
    {tipo:'Café da manhã', carbo: 20, proteina: 15, gordura: 13, caloria: 200},
    {tipo:'Almoço', carbo: 21, proteina: 22, gordura: 10, caloria: 300},
    {tipo:'Lanche', carbo: 22, proteina: 20, gordura: 2, caloria: 150},
    {tipo:'Jantar', carbo: 15, proteina: 10, gordura: 5, caloria: 200},
    {tipo:'Ceia', carbo: 15, proteina: 10, gordura: 9, caloria: 10},
]
const planoMock: Plano = {carboMeta: 180, proteinaMeta: 100, gorduraMeta: 65, caloriaMeta: 1800, hidratacaoMeta: 2.5}
const hidratacaoMock: Hidratacao = {hidratacao: 1.8}
const pesoMock: RegistroPeso[] = [
  {peso: 80, data: '2026-04-01'},
  {peso: 78, data: '2026-05-01'},
  {peso: 70, data: '2026-06-01'},
  {peso: 75, data: '2026-07-01'},
  {peso: 69.5, data: '2026-08-01'},
  {peso: 62.8, data: '2026-09-01'},
]
const consultaMock: ProximaConsulta = {nomeNutri: 'Mariana Alves', crn: '1234', horario: '14:30', dia: '18', mes: 'Set.', ano: '2026', iconeNutri: ''}


export default function HomePaciente() {

  useEffect(() => {
    const URL_BACKEND = "http://localhost:3000";
    const controller = new AbortController();
    const timeoutid = setTimeout(() => controller.abort(), 5000);

    fetchAutenticado(URL_BACKEND, { signal: controller.signal })
      .then((response) => {
        const texto = response.text();
        console.log("Resposta do backend:", texto);
      })
      .catch((error) => {
        if(error.name === "AbortError" && error instanceof Error) {
          console.error("Erro: A requisição demorou mais de 5 segundos e foi abortada.");
        } else {
          console.error("Erro ao fazer a requisição:", error);
        }
      })
      .finally(() => {
        clearTimeout(timeoutid);
      });
  }, []);

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView>
        <View style={styles.header}>

          <View style={styles.fotoId}>
            <Text style={[styles.title, {color: '#1b4332', fontSize: 23}]} >{pacienteMock.nome[0]}</Text>
          </View>  

          <View style={{flexDirection: 'column', }}>
            <Text style={styles.title}> Olá, {pacienteMock.nome}! </Text>
            <Text style={styles.description}> Que bom ter você por aqui! </Text>
          </View>

          <View style={{flexDirection: 'column', marginLeft: 'auto'}}>
            <Text style={[styles.title, {fontSize: 14}]}> Hoje </Text>
            <Text style={styles.description}> 05 de set. </Text>
            <Text style={styles.description}> Sexta-feira </Text>
          </View>

        </View>

        <ResumoDeHoje refeicao={refeicaoMock} plano={planoMock}/>

        <HidratacaoInfo total={hidratacaoMock} meta={planoMock}/>

        <View style={{flexDirection: 'row', alignContent: 'space-between', marginHorizontal: 10}}>
          <EvolucaoInfo pesos={pesoMock}/>
          <ConsultaInfo consulta={consultaMock}/>
        </View>

      </ScrollView>

      <Navbar activeTab="Home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: 'row',  
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },

  title: {
    color: '#1b4332',
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: fonts.regular,
    textAlign: 'left',
  },
  
  description: {
    color: "#686363",
    fontSize: 11,
    textAlign: 'left',
  },

  fotoId: {
    width: 43,
    height: 43,
    borderRadius: 26,
    backgroundColor: '#E0F5E3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
});