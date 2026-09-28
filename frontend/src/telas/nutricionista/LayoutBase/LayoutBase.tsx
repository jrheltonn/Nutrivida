import React, { useState, useEffect } from "react"
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, Pressable } from "react-native";    
import { Navbar } from "../../../components/web/Navbar";
import { styles } from "./styles";
import { router } from "expo-router";

const consultas = [
    {
        paciente: "João da Silva",
        horario: "09:00",
        status: "Confirmada",
        especialidade: "Nutrição Clinica",
        cor: "#10b981",
    },
    {   
        paciente: "Pedro Santos",
        horario: "10:30",
        status: "Confirmada",
        especialidade: "Nutrição Clinica",
        cor: "#10b981",
    },
    {
        paciente: "Maria Oliveira",
        horario: "14:00",
        status: "Em Espera",
        especialidade: "Nutrição Esportiva",
        cor: "#f59e0b",
    },
    {
        paciente: "Ana Souza",
        horario: "15:30",
        status: "Agendado",
        especialidade: "Nutrição Clinica",
        cor: "#9ca3af",
    }
];

const pacientes = [
    {
        nome: "João da Silva",
        objetivo: "Perda de Peso",
        ultimaConsulta: "10/06/2024",
        idade: 30,
        peso: 80,
        altura: 1.75,
        foto: require("../../../../assets/images/semfoto.png"),
    },
    {
        nome: "Pedro Santos",
        objetivo: "Perda de Peso",
        ultimaConsulta: "18/06/2024",
        idade: 40,
        peso: 85,
        altura: 1.80,
        foto: require("../../../../assets/images/semfoto.png"),
    },
    {
        nome: "Maria Oliveira",
        objetivo: "Ganho de Massa Muscular",
        ultimaConsulta: "12/06/2024",
        idade: 25,
        peso: 60,
        altura: 1.65,
        foto: require("../../../../assets/images/semfoto.png"),
    },
    {
        nome: "Ana Souza",
        objetivo: "Melhora na Performance",
        ultimaConsulta: "15/06/2024",
        idade: 35,
        peso: 70,
        altura: 1.70,
        foto: require("../../../../assets/images/semfoto.png"),
    },
    {
        nome: "Pedro Santos",
        objetivo: "Melhora na Performance",
        ultimaConsulta: "18/06/2024",
        idade: 40,
        peso: 85,
        altura: 1.80,
        foto: require("../../../../assets/images/semfoto.png"),
    }
];

const coresObjetivo: Record<string, string> = {
    "Perda de Peso": "#f87171", // Vermelho
    "Ganho de Massa Muscular": "#60a5fa", // Azul
    "Melhora na Performance": "#34d399", // Verde
};

export function LayoutBase() {
    // Estado para guardar a resposta do back
    const [mensagemBackend, setMensagemBackend] = useState("Conectando ao servidor...");
    
    // Fazendo a requisicao assim que a tela abre
    useEffect(() => {
        const URL_BACKEND = 'http://192.168.1.2:3000/';

        fetch(URL_BACKEND)
            .then(resposta => resposta.text())
            .then(texto => {
                setMensagemBackend(`Conexao OK: ${texto}`);
            })
            .catch(error => {
                console.error("Erro na API:", error);
                setMensagemBackend("Backend offline (Verifique o IP)");
            });
            
    }, []);

    return (
        
        <View style={styles.container}>
            <Navbar page="dashboard" pacienteSelecionado={false} />
            <View style={styles.header}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.titulo}>Olá, Dra. Camila</Text>
                    <Text style={styles.subtitulo}>Bem-vinda de volta ao NutriVida</Text>
                
                    <Text style={{...styles.subtitulo, color: '#10b981', fontWeight: 'bold', marginTop: 5 }}>
                        {mensagemBackend}
                    </Text>
                </View>

                <View style={styles.iconsContainer}>
                    <TouchableOpacity>
                        <Image source={require("../../../../assets/images/notificacao.png")} style={styles.notificacao} />
                    </TouchableOpacity>
                    
                    <Image source={require("../../../../assets/images/user.png")} style={styles.user} />
                </View>
            </View>

            <View style={styles.consultas}>
                <Text style={styles.titulo}>Consultas de hoje</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                <TouchableOpacity
                    onPress={() => router.push("/nutricionista/planoAlimentar")}
                    style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#F3F4F6",
                        borderWidth: 1,
                        borderColor: "#D1D5DB",
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                        borderRadius: 10,
                    }}>
                    <Text style={{ color: "#374151", fontWeight: "600", fontSize: 13 }}>
                        Teste: abrir plano alimentar
                    </Text>
                    
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => router.push("/nutricionista/gradeCalendario")}
                    style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#F3F4F6",
                        borderWidth: 1,
                        borderColor: "#D1D5DB",
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                        borderRadius: 10,
                    }}
                    >
                    <Text style={{ color: "#374151", fontWeight: "600", fontSize: 13 }}>
                        Teste: abrir calendário
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => router.push("/nutricionista/novaConsultaTeste")}
                    style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#F3F4F6",
                        borderWidth: 1,
                        borderColor: "#D1D5DB",
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                        borderRadius: 10,
                    }}
                >
                    <Text style={{ color: "#374151", fontWeight: "600", fontSize: 13 }}>
                        Teste: nova consulta
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => router.push("/nutricionista/detalhesConsultaTeste")}
                    style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#F3F4F6",
                        borderWidth: 1,
                        borderColor: "#D1D5DB",
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                        borderRadius: 10,
                    }}
                >
                    <Text style={{ color: "#374151", fontWeight: "600", fontSize: 13 }}>
                        Teste: detalhes consulta
                    </Text>
                </TouchableOpacity>
                </ScrollView>
                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }} contentContainerStyle={styles.lista}>
                    {consultas.map((consulta, index) => (
                        <View key={index} style={{ marginRight: 10 }}>
                            <View style={[styles.cardHeader,
                                index === 0 && styles.cardHeaderPrimeiro,
                            ]}>
                                <View style={styles.statusContainer}>
                                    <Text style={styles.hora}>{consulta.horario}</Text>
                                    <Text style={{ ...styles.subtitulo, color: consulta.cor }}>{consulta.status}</Text>
                                    
                                </View>
                                <Text style={{ ...styles.subtitulo, fontWeight: "bold" }}>{consulta.paciente}</Text>
                                <Text style={styles.subtitulo}>{consulta.especialidade}</Text>
                                
                            </View>
                        </View>
                    ))}
                </ScrollView>

            </View>

            <View style={styles.pacientes}>
                <View style={styles.header}>
                    <View style={{ flex: 1, marginTop: 10 }}>
                        <Text style={styles.titulo}>Meus Pacientes</Text>
                        <Text style={styles.subtitulo}>Lista de acompanhamento ativo</Text>
                    </View>
                    <View style={styles.campoBusca}>
                        <Image source={require("../../../../assets/images/lupa.png")} style={styles.lupa} />
                        <TextInput placeholder="Buscar paciente..." style={[styles.inputBusca, styles.subtitulo]} />
                    </View>
                    <View style={styles.botaoAdicionar}>
                        <TouchableOpacity>
                            <Text style={styles.textoBotaoAdicionar}>+ Adicionar Paciente</Text>
                        </TouchableOpacity>
                    </View>

                </View>

                <View style={styles.cabecalhoPacientes}>
                    <Text style={[styles.tituloColuna, styles.colunaPaciente]}>Paciente</Text>
                    <Text style={[styles.tituloColuna, styles.colunaObjetivo]}>Objetivo</Text>
                    <Text style={[styles.tituloColuna, styles.colunaUltimaConsulta]}>Última Consulta</Text>
                    <Text style={[styles.tituloColuna, styles.colunaAcoes]}>Ações</Text>
                </View>

                <View style={styles.listaPacientes}>
                    <ScrollView showsVerticalScrollIndicator={true} style={{ marginTop: 10, height: 300 }} contentContainerStyle={{ paddingBottom: 20 }}>
                        {pacientes.map((paciente, index) => (
                            <View key={index} style={styles.pacienteItem}>
                                <View style={[styles.pacienteInfo, styles.colunaPaciente]}>
                                    <Image source={paciente.foto} style={styles.user} />
                                    <View style={styles.pacienteTexto}>
                                        <Text style={styles.titulo}>{paciente.nome}</Text>
                                        <Text style={styles.subtitulo}>{paciente.idade} anos</Text>
                                    </View>
                                </View>

                                <View style={[styles.pacienteObjetivoContainer, styles.colunaObjetivo]}>
                                    <Text style={{ ...styles.subtitulo, color: coresObjetivo[paciente.objetivo] ?? "#474c56", fontWeight: "bold", padding: 4, borderRadius: 4, backgroundColor: `${coresObjetivo[paciente.objetivo] ?? "#474c56"}33` }}>
                                        {paciente.objetivo}
                                    </Text>
                                </View>
                                <Text style={[styles.pacienteUltimaConsulta, styles.colunaUltimaConsulta]}>{paciente.ultimaConsulta}</Text>
                                
                                <TouchableOpacity style={styles.colunaAcoes}>
                                    <View style={styles.pacienteAcaoBotao}>
                                        <Text style={styles.verProntuario}>Ver Prontuário</Text>
                                    </View>
                                </TouchableOpacity>
                                   
                                
                                
                            </View>
                    ))}</ScrollView>
                    
                </View>
            </View>
            
        </View>
    );
}

