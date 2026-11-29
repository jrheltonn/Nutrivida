import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import ModalNovaConsulta from "../../../components/web/Modal/ModalNovaConsulta";
import ModalDetalhesConsulta, {
  Consulta,
} from "../../../components/web/Modal/ModalDetalhesConsulta";
import { webPointer } from "../../../utils/plataforma";
import GradeCalendario, { ConsultaApi } from "./GradeCalendario";
import { fetchAutenticado, obterToken } from "../../../services/autenticacao";
import { API_URL } from "@/config/api";

const API_CONSULTAS = `${API_URL}/consulta`;

interface DadosNovaConsulta {
  paciente: string;
  data: string;
  horarioInicio: string;
  horarioFim: string;
}

interface PacienteApi {
  uuid: string;
  usuario: {
    nome: string;
  } | null;
}

interface ConsultaBackend {
  id_consulta: number;
  uuid_paciente: string;
  uuid_nutricionista: string;
  data_consulta: string;
  horario_inicio: string;
  horario_fim: string;
  local?: string;
}

function obterIdNutricionista(token: string): string {
  const segmento = token.split(".")[1];
  if (!segmento) throw new Error("Token de autenticação inválido.");

  const base64 = segmento.replace(/-/g, "+").replace(/_/g, "/");
  const payload = JSON.parse(
    atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")),
  ) as { id?: string };
  if (!payload.id)
    throw new Error("Não foi possível identificar o nutricionista no token.");

  return payload.id;
}

async function mensagemErro(
  response: Response,
  fallback: string,
): Promise<string> {
  const body = await response.json().catch(() => null);
  return body?.message ?? fallback;
}

export default function TelaAgendaSemanal() {
  const [isModalNovaVisible, setModalNovaVisible] = useState<boolean>(false);
  const [consultaSelecionada, setConsultaSelecionada] =
    useState<Consulta | null>(null);
  const [consultaEditada, setConsultaEditada] =
    useState<Consulta | null>(null);
  const [consultas, setConsultas] = useState<ConsultaApi[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let telaAtiva = true;

    const carregarConsultas = async () => {
      try {
        const token = await obterToken();
        if (!token)
          throw new Error("Faça login novamente para ver suas consultas.");

        const nutricionistaId = obterIdNutricionista(token);
        const response = await fetchAutenticado(API_CONSULTAS);
        if (!response.ok)
          throw new Error(
            await mensagemErro(
              response,
              "Não foi possivel carregar as consultas.",
            ),
          );

        const dados = (await response.json()) as ConsultaBackend[];
        if (!Array.isArray(dados))
          throw new Error("A API retornou uma lista de consultas inválida.");

        const respostaPacientes = await fetchAutenticado(
          `${API_URL}/cadastro/meus-pacientes`,
        );
        if (!respostaPacientes.ok)
          throw new Error("Não foi possível carregar os nomes dos pacientes.");

        const pacientes = (await respostaPacientes.json()) as PacienteApi[];
        const nomesPacientes = new Map(
          pacientes.map((paciente) => [
            paciente.uuid.toLowerCase(),
            paciente.usuario?.nome ?? "Nome não informado",
          ]),
        );

        const consultasDoNutricionista = dados
          .filter(
            (consulta) =>
              consulta.uuid_nutricionista.toLowerCase() ===
              nutricionistaId.toLowerCase(),
          )
          .map((consulta) => ({
            id: String(consulta.id_consulta),
            paciente:
              nomesPacientes.get(consulta.uuid_paciente.toLowerCase()) ??
              "Nome não informado",
            nutricionista: consulta.uuid_nutricionista,
            data: `${consulta.data_consulta}T${consulta.horario_inicio}`,
            status: "Confirmado",
          }));
        if (telaAtiva) setConsultas(consultasDoNutricionista);
      } catch (erroCarregamento) {
        if (telaAtiva) {
          setErro(
            erroCarregamento instanceof Error
              ? erroCarregamento.message
              : "Erro ao carregar consultas.",
          );
        }
      } finally {
        if (telaAtiva) setCarregando(false);
      }
    };

    carregarConsultas();
    return () => {
      telaAtiva = false;
    };
  }, []);

  const salvarConsulta = async (dados: DadosNovaConsulta) => {
    const token = await obterToken();
    if (!token)
      throw new Error("Faça login novamente para agendar uma consulta.");

    const nutricionistaId = obterIdNutricionista(token);
    const respostaPacientes = await fetchAutenticado(
      `${API_URL}/cadastro/meus-pacientes`,
    );
    if (!respostaPacientes.ok)
      throw new Error("Não foi possível identificar os pacientes vinculados.");

    const pacientes = (await respostaPacientes.json()) as PacienteApi[];
    const paciente = pacientes.find(
      (item) =>
        item.usuario?.nome?.trim().toLowerCase() ===
        dados.paciente.trim().toLowerCase(),
    );
    if (!paciente)
      throw new Error(
        "Paciente não encontrado entre os pacientes vinculados a este nutricionista.",
      );

    const response = await fetchAutenticado(API_CONSULTAS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uuid_paciente: paciente.uuid,
        uuid_nutricionista: nutricionistaId,
        data_consulta: dados.data,
        horario_inicio: dados.horarioInicio,
        horario_fim: dados.horarioFim,
        local: "Presencial",
      }),
    });

    if (!response.ok)
      throw new Error(
        await mensagemErro(response, "Não foi possível salvar a consulta."),
      );

    const consultaCriada = (await response.json()) as ConsultaBackend;
    const consultaParaAgenda: ConsultaApi = {
      id: String(consultaCriada.id_consulta),
      paciente: dados.paciente,
      nutricionista: nutricionistaId,
      data: `${consultaCriada.data_consulta}T${consultaCriada.horario_inicio}`,
      status: "Confirmado",
    };
    setConsultas((consultasAtuais) => [
      ...consultasAtuais,
      consultaParaAgenda,
    ]);
    setErro(null);
  };

  const atualizarConsulta = async (dados: DadosNovaConsulta) => {
    if (!consultaEditada) return;

    const response = await fetchAutenticado(`${API_CONSULTAS}/${consultaEditada.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data_consulta: dados.data,
        horario_inicio: dados.horarioInicio,
        horario_fim: dados.horarioFim,
        local: "Presencial",
      }),
    });

    if (!response.ok)
      throw new Error(
        await mensagemErro(response, "Não foi possível atualizar a consulta."),
      );

    const consultaAtualizada = (await response.json()) as ConsultaBackend;
    setConsultas((consultasAtuais) =>
      consultasAtuais.map((consulta) =>
        consulta.id === consultaEditada.id
          ? {
              ...consulta,
              data: `${consultaAtualizada.data_consulta}T${consultaAtualizada.horario_inicio}`,
            }
          : consulta,
      ),
    );
    setConsultaEditada(null);
    setErro(null);
  };

  const excluirConsulta = async (consulta: Consulta) => {
    const response = await fetchAutenticado(`${API_CONSULTAS}/${consulta.id}`, {
      method: "DELETE",
    });

    if (!response.ok)
      throw new Error(
        await mensagemErro(response, "Não foi possível excluir a consulta."),
      );

    setConsultas((consultasAtuais) =>
      consultasAtuais.filter((item) => item.id !== consulta.id),
    );
    setConsultaSelecionada(null);
    setErro(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.pageTitle}>Agenda Semanal</Text>
            <Text style={styles.pageSubtitle}>Consultas da semana</Text>
          </View>

          <TouchableOpacity
            style={[styles.button, webPointer]}
            onPress={() => setModalNovaVisible(true)}
          >
            <Feather name="plus" size={16} color="white" />
            <Text style={styles.buttonText}>Nova Consulta</Text>
          </TouchableOpacity>
        </View>

        {carregando ? (
          <Text style={styles.feedback}>Carregando consultas...</Text>
        ) : null}
        {erro ? <Text style={styles.error}>{erro}</Text> : null}

        <GradeCalendario
          consultas={consultas}
          onAoSelecionarConsulta={(consulta: Consulta) =>
            setConsultaSelecionada(consulta)
          }
        />
      </View>

      {/* Modal para criar nova consulta */}
      <ModalNovaConsulta
        visible={isModalNovaVisible}
        onClose={() => setModalNovaVisible(false)}
        onSalvar={salvarConsulta}
      />

      <ModalNovaConsulta
        key={`editar-${consultaEditada?.id ?? 'fechado'}`}
        visible={!!consultaEditada}
        consultaInicial={
          consultaEditada
            ? {
                paciente: consultaEditada.paciente,
                dataIso: consultaEditada.dataIso,
                horarioInicio: consultaEditada.horarioInicio,
              }
            : null
        }
        onClose={() => setConsultaEditada(null)}
        onSalvar={atualizarConsulta}
      />

      {/* Modal para ver os detalhes da consulta existente */}
      <ModalDetalhesConsulta
        key={consultaSelecionada?.id ?? "fechado"}
        visible={!!consultaSelecionada}
        consulta={consultaSelecionada}
        onClose={() => setConsultaSelecionada(null)}
        onExcluir={excluirConsulta}
        onEditar={(consulta) => {
          setConsultaSelecionada(null);
          setConsultaEditada(consulta);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#f9fafb",
  },
  mainContent: {
    flex: 1,
    padding: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 30,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1f2937",
  },
  pageSubtitle: {
    fontSize: 14,
    color: "#9ca3af",
    marginTop: 4,
  },
  feedback: {
    color: "#6b7280",
    marginBottom: 12,
  },
  error: {
    color: "#b91c1c",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#10b981",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    gap: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
});
