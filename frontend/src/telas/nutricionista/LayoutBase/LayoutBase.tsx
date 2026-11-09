import React, { useState, useEffect } from "react"
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, useWindowDimensions } from "react-native";
import { styles } from "./styles";
import { router } from "expo-router";
import { fetchAutenticado } from "@/services/autenticacao";
import type { Paciente } from "@/types/paciente";
import { API_URL } from "@/config/api";

const consultas = [
    {
        paciente: "JoÃƒÆ’Ã‚Â£o da Silva",
        horario: "09:00",
        status: "Confirmada",
        especialidade: "NutriÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o Clinica",
        cor: "#10b981",
    },
    {   
        paciente: "Pedro Santos",
        horario: "10:30",
        status: "Confirmada",
        especialidade: "NutriÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o Clinica",
        cor: "#10b981",
    },
    {
        paciente: "Maria Oliveira",
        horario: "14:00",
        status: "Em Espera",
        especialidade: "NutriÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o Esportiva",
        cor: "#f59e0b",
    },
    {
        paciente: "Ana Souza",
        horario: "15:30",
        status: "Agendado",
        especialidade: "NutriÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o Clinica",
        cor: "#9ca3af",
    }
];

const pacientes = [
    {
        nome: "JoÃƒÆ’Ã‚Â£o da Silva",
        objetivo: "Perda de Peso",
        ultimaConsulta: "10/06/2024",
        idade: 30,
        peso: 80,
        altura: 1.75,
        foto: require("../../../../assets/images/semfoto.png"),
        idPct: "11111"
    },
    {
        nome: "Pedro Santos",
        objetivo: "Perda de Peso",
        ultimaConsulta: "18/06/2024",
        idade: 40,
        peso: 85,
        altura: 1.80,
        foto: require("../../../../assets/images/semfoto.png"),
        idPct: "22222"
    },
    {
        nome: "Maria Oliveira",
        objetivo: "Ganho de Massa Muscular",
        ultimaConsulta: "12/06/2024",
        idade: 25,
        peso: 60,
        altura: 1.65,
        foto: require("../../../../assets/images/semfoto.png"),
        idPct: "33333"
    },
    {
        nome: "Ana Souza",
        objetivo: "Melhora na Performance",
        ultimaConsulta: "15/06/2024",
        idade: 35,
        peso: 70,
        altura: 1.70,
        foto: require("../../../../assets/images/semfoto.png"),
        idPct: "44444"
    },
    {
        nome: "Pedro Santos",
        objetivo: "Melhora na Performance",
        ultimaConsulta: "18/06/2024",
        idade: 40,
        peso: 85,
        altura: 1.80,
        foto: require("../../../../assets/images/semfoto.png"),
        idPct: "55555"
    }
];

const coresObjetivo: Record<string, string> = {
    "Perda de Peso": "#f87171", // Vermelho
    "Ganho de Massa Muscular": "#60a5fa", // Azul
    "Melhora na Performance": "#34d399", // Verde
};

export function LayoutBase() {
    const { width } = useWindowDimensions();
    const isCompact = width < 900;

    // Estado para guardar a resposta do back
    const [mensagemBackend, setMensagemBackend] = useState("Conectando ao servidor...");
    
    // Fazendo a requisicao assim que a tela abre
    useEffect(() => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        fetchAutenticado(API_URL, { signal: controller.signal })
            .then(async resposta => {
                const texto = await resposta.text();
                setMensagemBackend(`Conexao OK: ${texto}`);
            })
            .catch(error => {
                if (error instanceof Error && error.name === 'AbortError') {
                    setMensagemBackend('Backend offline (tempo limite excedido)');
                } else {
                    console.error('Erro na API:', error);
                    setMensagemBackend('Backend offline (verifique o servidor)');
                }
            })
            .finally(() => {
                clearTimeout(timeoutId);
            });
    }, []);

    return (
        
        <ScrollView style={styles.container} contentContainerStyle={styles.dashboardContent} showsVerticalScrollIndicator={false}>
            <View style={[styles.header, isCompact && styles.headerCompact]}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.titulo}>OlÃƒÆ’Ã‚Â¡, Dra. Camila</Text>
                    <Text style={styles.subtitulo}>Bem-vinda de volta ao NutriVida</Text>
                
                    <Text style={{...styles.subtitulo, color: '#10b981', fontWeight: 'bold', marginTop: 5 }}>
                        {mensagemBackend}
                    </Text>
                </View>

                <View style={[styles.iconsContainer, isCompact && styles.iconsContainerCompact]}>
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
               
                </ScrollView>
                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }} contentContainerStyle={styles.lista}>
                    {consultas.map((consulta, index) => (
                        <View key={index} style={styles.consultaItem}>
                            <View style={[styles.cardHeader, isCompact && styles.cardHeaderCompact,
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
                <View style={[styles.pacientesHeader, isCompact && styles.pacientesHeaderCompact]}>
                    <View style={{ flex: 1, marginTop: 10 }}>
                        <Text style={styles.titulo}>Meus Pacientes</Text>
                        <Text style={styles.subtitulo}>Lista de acompanhamento ativo</Text>
                    </View>
                    <View style={[styles.campoBusca, isCompact && styles.campoBuscaCompact]}>
                        <Image source={require("../../../../assets/images/lupa.png")} style={styles.lupa} />
                        <TextInput placeholder="Buscar paciente..." style={[styles.inputBusca, styles.subtitulo]} />
                    </View>
                    <View style={[styles.botaoAdicionar, isCompact && styles.botaoAdicionarCompact]}>
                        <TouchableOpacity
                            style={[styles.botaoAdicionar, isCompact && styles.botaoAdicionarCompact]}
                            onPress={() => router.push("/nutricionista/cadastroPaciente")}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.textoBotaoAdicionar}>+ Adicionar Paciente</Text>
                        </TouchableOpacity>
                    </View>

                </View>

                <ScrollView
                    horizontal={isCompact}
                    showsHorizontalScrollIndicator={isCompact}
                    contentContainerStyle={styles.tabelaScrollContent}
                >
                    <View style={isCompact ? styles.tabelaPacientesCompact : styles.tabelaPacientes}>
                        <View style={styles.cabecalhoPacientes}>
                            <Text style={[styles.tituloColuna, styles.colunaPaciente]}>Paciente</Text>
                            <Text style={[styles.tituloColuna, styles.colunaObjetivo]}>Objetivo</Text>
                            <Text style={[styles.tituloColuna, styles.colunaUltimaConsulta]}>ÃƒÆ’Ã…Â¡ltima Consulta</Text>
                            <Text style={[styles.tituloColuna, styles.colunaAcoes]}>AÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Âµes</Text>
                        </View>

                <View style={styles.listaPacientes}>
                    <ScrollView showsVerticalScrollIndicator={true} style={styles.listaPacientesScroll} contentContainerStyle={{ paddingBottom: 20 }}>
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
                                
                                <TouchableOpacity 
                                    style={styles.colunaAcoes}
                                        onPress={() =>
                                        router.push({
                                            pathname: "/nutricionista/prontuario",
                                            params: {
                                                nome: paciente.nome,
                                                objetivo: paciente.objetivo,
                                                idade: String(paciente.idade),
                                                peso: String(paciente.peso),
                                                id: paciente.idPct
                                            },
                                        })
                                    }
                                >
                                    <View style={styles.pacienteAcaoBotao}>
                                        <Text style={styles.verProntuario}>Ver ProntuÃƒÆ’Ã‚Â¡rio</Text>
                                    </View>
                                </TouchableOpacity>
                                   
                                
                                
                            </View>
                    ))}</ScrollView>
                    
                </View>
                    </View>
                </ScrollView>
            </View>
            
        </ScrollView>
    );
}
