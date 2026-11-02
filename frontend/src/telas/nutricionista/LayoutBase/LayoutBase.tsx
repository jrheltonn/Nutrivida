import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  useWindowDimensions,
} from "react-native";
import { styles } from "./styles";
import { router } from "expo-router";
import { fetchAutenticado } from "@/services/autenticacao";
import { Erro } from "@/components/web/planoAlimentar/popUpDeErro/erro";

//Tipos de paciente
//Tipo de dados que são retornados pela API do backend
type PacienteAPI = {
  uuid: string;
  uuid_nutricionista: string;
  meta: string | null;
  data_nascimento: string | null;
  usuario: {
    nome: string;
    email: string;
    telefone: string | null;
    foto: string | null;
  } | null;
};
//Tipos de dados mostrados na tela do dashboard do nutricionista
type PacienteTela = {
  idPct: string;
  nome: string;
  objetivo: string;
  idade: number | null;
  ultimaConsulta: string;
  foto: any;
};

type ConsultaAPI = {
  id_consulta: number;
  uuid_paciente: string;
  uuid_nutricionista: string;
  data_consulta: string;
  horario_inicio: string;
  horario_fim: string;
  local: string;
  nome_paciente: string;
};

const coresObjetivo: Record<string, string> = {
  "Perda de Peso": "#f87171", // Vermelho
  "Ganho de Massa Muscular": "#60a5fa", // Azul
  "Melhora na Performance": "#34d399", // Verde
};

function calcularIdade(dataNascimento: string | null): number | null {
  if (!dataNascimento) return null;

  // Espera o formato YYYY-MM-DD
  const partes = dataNascimento.split("-");
  if (partes.length !== 3) return null;
  const [ano, mes, dia] = partes.map(Number);
  const nascimento = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  // Verifica se a data é válida e não está no futuro
  if (
    nascimento.getFullYear() !== ano ||
    nascimento.getMonth() !== mes - 1 ||
    nascimento.getDate() !== dia ||
    nascimento > hoje
  ) {
    return null;
  }
  let idade = hoje.getFullYear() - ano;
  const jaFezAniversario =
    hoje.getMonth() + 1 > mes ||
    (hoje.getMonth() + 1 === mes && hoje.getDate() >= dia);
  if (!jaFezAniversario) {
    idade--;
  }
  return idade;
}

export function LayoutBase() {
  const { width } = useWindowDimensions();
  const isCompact = width < 900;
  const [pacientes, setPacientes] = useState<PacienteTela[]>([]);
  const [carregandoPacientes, setCarregandoPacientes] = useState(true);
  const [erroPacientes, setErroPacientes] = useState<string | null>(null);
  const [busca, setBusca] = useState("");

  const [consultas, setConsultas] = useState<ConsultaAPI[]>([]);
  const [carregandoConsultas, setCarregandoConsultas] = useState(true);
  const [erroConsultas, setErroConsultas] = useState<string | null>(null);

  // Estado para guardar a resposta do back
  const [mensagemBackend, setMensagemBackend] = useState(
    "Conectando ao servidor...",
  );

  // Fazendo a requisicao assim que a tela abre
  useEffect(() => {
    const URL_BACKEND = "http://localhost:3000";
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    fetchAutenticado(URL_BACKEND, { signal: controller.signal })
      .then(async (resposta) => {
        const texto = await resposta.text();
        setMensagemBackend(`Conexao OK: ${texto}`);
      })
      .catch((error) => {
        if (error instanceof Error && error.name === "AbortError") {
          setMensagemBackend("Backend offline (tempo limite excedido)");
        } else {
          console.error("Erro na API:", error);
          setMensagemBackend("Backend offline (verifique o servidor)");
        }
      })
      .finally(() => {
        clearTimeout(timeoutId);
      });
  }, []);
  useEffect(() => {
    async function carregarPacientes() {
      try {
        setCarregandoPacientes(true);
        setErroPacientes(null);

        const resposta = await fetchAutenticado(
          "http://localhost:3000/cadastro/meus-pacientes",
        );

        if (!resposta.ok) {
          throw new Error(`Erro ao buscar pacientes: ${resposta.status}`);
        }

        const dados: PacienteAPI[] = await resposta.json();

        const pacientesFormatados: PacienteTela[] = dados.map((paciente) => ({
          idPct: paciente.uuid,
          nome: paciente.usuario?.nome ?? "Sem nome",
          objetivo: paciente.meta ?? "Não informado",
          idade: calcularIdade(paciente.data_nascimento),
          ultimaConsulta: "Não informada",
          foto: require("../../../../assets/images/semfoto.png"),
        }));

        setPacientes(pacientesFormatados);
      } catch (erro) {
        console.error("Erro ao carregar pacientes:", erro);
        setErroPacientes(
          "Não foi possível carregar os pacientes. Verifique sua conexão e tente novamente.",
        );
      } finally {
        setCarregandoPacientes(false);
      }
    }

    carregarPacientes();
  }, []);
  const pacientesFiltrados = pacientes.filter((paciente) =>
    paciente.nome.toLowerCase().includes(busca.trim().toLowerCase()),
  );
  useEffect(() => {
    async function carregarConsultas() {
      try {
        setCarregandoConsultas(true);
        setErroConsultas(null);
        const resposta = await fetchAutenticado(
          "http://localhost:3000/consulta/minhas/hoje",
        );
        if (!resposta.ok) {
          throw new Error(`Erro ao buscar consultas: ${resposta.status}`);
        }
        const dados: ConsultaAPI[] = await resposta.json();
        setConsultas(dados);
      } catch (erro) {
        console.error("Erro ao carregar consultas:", erro);
        setErroConsultas("Não foi possível carregar as consultas de hoje.");
      } finally {
        setCarregandoConsultas(false);
      }
    }
    carregarConsultas();
  }, []);

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.dashboardContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, isCompact && styles.headerCompact]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.titulo}>Olá, Dra. Camila</Text>
            <Text style={styles.subtitulo}>
              Bem-vinda de volta ao NutriVida
            </Text>

            <Text
              style={{
                ...styles.subtitulo,
                color: "#10b981",
                fontWeight: "bold",
                marginTop: 5,
              }}
            >
              {mensagemBackend}
            </Text>
          </View>

          <View
            style={[
              styles.iconsContainer,
              isCompact && styles.iconsContainerCompact,
            ]}
          >
            <TouchableOpacity>
              <Image
                source={require("../../../../assets/images/notificacao.png")}
                style={styles.notificacao}
              />
            </TouchableOpacity>

            <Image
              source={require("../../../../assets/images/user.png")}
              style={styles.user}
            />
          </View>
        </View>
        <View style={styles.consultas}>
          <Text style={styles.titulo}>Consultas de hoje</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
            }}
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
              }}
            >
              <Text
                style={{ color: "#374151", fontWeight: "600", fontSize: 13 }}
              >
                Teste: abrir plano alimentar
              </Text>
            </TouchableOpacity>
          </ScrollView>
          {carregandoConsultas && (
            <Text style={styles.subtitulo}>Carregando consultas...</Text>
          )}

          {!carregandoConsultas && !erroConsultas && consultas.length === 0 && (
            <Text style={styles.subtitulo}>
              Nenhuma consulta agendada para hoje.
            </Text>
          )}
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 10 }}
            contentContainerStyle={styles.lista}
          >
            {consultas.map((consulta, index) => (
              <View key={consulta.id_consulta} style={styles.consultaItem}>
                <View
                  style={[
                    styles.cardHeader,
                    isCompact && styles.cardHeaderCompact,
                    index === 0 && styles.cardHeaderPrimeiro,
                  ]}
                >
                  <View style={styles.statusContainer}>
                    <Text style={styles.hora}>
                      {consulta.horario_inicio.slice(0, 5)}
                    </Text>

                    <Text style={styles.subtitulo}>{consulta.local}</Text>
                  </View>

                  <Text
                    style={{
                      ...styles.subtitulo,
                      fontWeight: "bold",
                    }}
                  >
                    {consulta.nome_paciente}
                  </Text>

                  <Text style={styles.subtitulo}>
                    Até {consulta.horario_fim.slice(0, 5)}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.pacientes}>
          <View
            style={[
              styles.pacientesHeader,
              isCompact && styles.pacientesHeaderCompact,
            ]}
          >
            <View style={{ flex: 1, marginTop: 10 }}>
              <Text style={styles.titulo}>Meus Pacientes</Text>
              <Text style={styles.subtitulo}>
                Lista de acompanhamento ativo
              </Text>
            </View>
            <View
              style={[styles.campoBusca, isCompact && styles.campoBuscaCompact]}
            >
              <Image
                source={require("../../../../assets/images/lupa.png")}
                style={styles.lupa}
              />
              <TextInput
                placeholder="Buscar paciente..."
                style={[styles.inputBusca, styles.subtitulo]}
                value={busca}
                onChangeText={setBusca}
              />
            </View>
            <View
              style={[
                styles.botaoAdicionar,
                isCompact && styles.botaoAdicionarCompact,
              ]}
            >
              <TouchableOpacity>
                <Text style={styles.textoBotaoAdicionar}>
                  + Adicionar Paciente
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          {carregandoPacientes && (
            <Text style={styles.subtitulo}>Carregando pacientes...</Text>
          )}

          {!carregandoPacientes &&
            !erroPacientes &&
            pacientesFiltrados.length === 0 && (
              <Text style={styles.subtitulo}>Nenhum paciente encontrado.</Text>
            )}
          <ScrollView
            horizontal={isCompact}
            showsHorizontalScrollIndicator={isCompact}
            contentContainerStyle={styles.tabelaScrollContent}
          >
            <View
              style={
                isCompact
                  ? styles.tabelaPacientesCompact
                  : styles.tabelaPacientes
              }
            >
              <View style={styles.cabecalhoPacientes}>
                <Text style={[styles.tituloColuna, styles.colunaPaciente]}>
                  Paciente
                </Text>
                <Text style={[styles.tituloColuna, styles.colunaObjetivo]}>
                  Objetivo
                </Text>
                <Text
                  style={[styles.tituloColuna, styles.colunaUltimaConsulta]}
                >
                  Última Consulta
                </Text>
                <Text style={[styles.tituloColuna, styles.colunaAcoes]}>
                  Ações
                </Text>
              </View>

              <View style={styles.listaPacientes}>
                <ScrollView
                  showsVerticalScrollIndicator={true}
                  style={styles.listaPacientesScroll}
                  contentContainerStyle={{ paddingBottom: 20 }}
                >
                  {pacientesFiltrados.map((paciente) => (
                    <View key={paciente.idPct} style={styles.pacienteItem}>
                      <View
                        style={[styles.pacienteInfo, styles.colunaPaciente]}
                      >
                        <Image source={paciente.foto} style={styles.user} />
                        <View style={styles.pacienteTexto}>
                          <Text style={styles.titulo}>{paciente.nome}</Text>
                          <Text style={styles.subtitulo}>
                            {paciente.idade !== null
                              ? `${paciente.idade} anos`
                              : "Idade não informada"}
                          </Text>
                        </View>
                      </View>

                      <View
                        style={[
                          styles.pacienteObjetivoContainer,
                          styles.colunaObjetivo,
                        ]}
                      >
                        <Text
                          style={{
                            ...styles.subtitulo,
                            color:
                              coresObjetivo[paciente.objetivo] ?? "#474c56",
                            fontWeight: "bold",
                            padding: 4,
                            borderRadius: 4,
                            backgroundColor: `${coresObjetivo[paciente.objetivo] ?? "#474c56"}33`,
                          }}
                        >
                          {paciente.objetivo}
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.pacienteUltimaConsulta,
                          styles.colunaUltimaConsulta,
                        ]}
                      >
                        {paciente.ultimaConsulta}
                      </Text>

                      <TouchableOpacity
                        style={styles.colunaAcoes}
                        onPress={() =>
                          router.push({
                            pathname: "/nutricionista/prontuario",
                            params: {
                              nome: paciente.nome,
                              objetivo: paciente.objetivo,
                              idade: String(paciente.idade),
                              peso: String(90),
                              id: paciente.idPct,
                            },
                          })
                        }
                      >
                        <View style={styles.pacienteAcaoBotao}>
                          <Text style={styles.verProntuario}>
                            Ver Prontuário
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  ))}
                </ScrollView>
              </View>
            </View>
          </ScrollView>
        </View>
      </ScrollView>
      <Erro
        visible={erroPacientes !== null || erroConsultas !== null}
        message={erroPacientes ?? erroConsultas ?? ""}
        onClose={() => {
          setErroPacientes(null);
          setErroConsultas(null);
        }}
      />
    </>
  );
}
