import {
  View,
  Text,
  ScrollView,
  useWindowDimensions,
  Pressable,
  TextInput,
} from "react-native";
import { styles } from "./ProntuarioTabs.styles";
import { HeaderProntuario } from "@/components/web/Prontuario/HeaderProntuario";
import { NavProntuario } from "@/components/web/Prontuario/NavProntuario";
import EvolucaoDoPeso from "@/components/web/Prontuario/EvolucaoDoPeso";
import DiarioDeDieta from "@/components/web/Prontuario/DiarioDeDieta";
import type { RegistroPeso } from "@/types/paciente";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { DocContainer } from "@/components/web/Prontuario/docContainer";
import { PlanoAlimentarAcoes } from "@/components/web/Prontuario/PlanoAlimentarAcoes";
import { buscarDietasPaciente, type DietaPaciente } from "@/services/dietas";
import {
  listarDocumentos,
  enviarDocumento,
  baixarDocumento,
  excluirDocumento,
  type DocumentoPaciente,
} from "@/services/documentos";
import { ModalFeedback, type FeedbackConfig } from "../shared/ModalFeedback";
import MetasNutricionais from "@/components/web/Prontuario/MetasNutricionais";
import GastosEnergeticos from "./GastosEnergeticos";
import { buscarMedicoesDoPaciente } from "@/services/paciente";

type Tab =
  | "Diário e Evolução"
  | "Gastos Energéticos"
  | "Metas Nutricionais"
  | "Anotações Privadas"
  | "Documentos";

export function Prontuario() {
  const { width } = useWindowDimensions();
  const isCompact = width < 900;
  const [activeTab, setActiveTab] = useState<Tab>("Diário e Evolução");
  const [value, onChangeText] = useState("");
  const [pesos, setPesos] = useState<RegistroPeso[]>([]);
  const pesoLoadRequest = useRef(0);

  const { nome, objetivo, idade, peso, id } = useLocalSearchParams<{
    nome: string;
    objetivo: string;
    idade: string;
    peso: string;
    id: string;
  }>();

  
  const uuidPaciente = id;

  const [ultimoPlano, setUltimoPlano] = useState<DietaPaciente | null>(null);
  const [carregandoPlano, setCarregandoPlano] = useState(true);
  const [erroConsultaPlano, setErroConsultaPlano] = useState(false);
  const [documentos, setDocumentos] = useState<DocumentoPaciente[]>([]);
  const [carregandoDocumentos, setCarregandoDocumentos] = useState(true);
  const [erroDocumentos, setErroDocumentos] = useState<string | null>(null);
  const [enviandoDocumento, setEnviandoDocumento] = useState(false);
  const [documentoEmOperacao, setDocumentoEmOperacao] = useState<string | null>(
    null,
  );
  const [feedback, setFeedback] = useState<FeedbackConfig | null>(null);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      async function carregarUltimoPlano() {
        setCarregandoPlano(true);
        setErroConsultaPlano(false);
        setUltimoPlano(null);
        if (!uuidPaciente) {
          setErroConsultaPlano(true);
          setCarregandoPlano(false);
          return;
        }
        try {
          const dietas = await buscarDietasPaciente(uuidPaciente);
          if (!ativo) return;
          // O back já retorna da mais recente
          setUltimoPlano(dietas[0] ?? null);
        } catch (error) {
          if (!ativo) return;
          console.error("Erro ao buscar dieta:", error);
          setErroConsultaPlano(true);
          setUltimoPlano(null);
        } finally {
          if (ativo) {
            setCarregandoPlano(false);
          }
        }
      }
      carregarUltimoPlano();
      return () => {
        ativo = false;
      };
    }, [uuidPaciente]),
  );
  useFocusEffect(
    useCallback(() => {
      if (activeTab !== "Documentos") return;

      let ativo = true;

      async function carregarDocumentos() {
        setCarregandoDocumentos(true);
        setErroDocumentos(null);
        setDocumentos([]);

        try {
          if (!uuidPaciente) {
            throw new Error("Paciente não identificado.");
          }

          const resposta = await listarDocumentos(uuidPaciente);

          if (!ativo) return;

          setDocumentos(resposta);
        } catch (error) {
          if (!ativo) return;

          setErroDocumentos(
            error instanceof Error
              ? error.message
              : "Erro ao carregar documentos.",
          );
        } finally {
          if (ativo) {
            setCarregandoDocumentos(false);
          }
        }
      }

      carregarDocumentos();

      return () => {
        ativo = false;
      };
    }, [uuidPaciente, activeTab]),
  );

  function criarNovaDieta() {
    if (!uuidPaciente) {
      console.error("Paciente não identificado.");
      return;
    }
    router.push({
      pathname: "/nutricionista/planoAlimentar",
      params: {
        pacienteId: uuidPaciente,
        nome: nome ?? "",
        objetivo: objetivo ?? "",
        modo: "novo",
      },
    });
  }
  const mostrarErro = (mensagem: string) => {
    setFeedback({
      tipo: "erro",
      titulo: "Ocorreu um erro",
      mensagem,
    });
  };

  const mostrarAviso = (mensagem: string) => {
    setFeedback({
      tipo: "aviso",
      titulo: "Atenção",
      mensagem,
    });
  };
  const mostrarSucesso = (mensagem: string) => {
    setFeedback({
      tipo: "sucesso",
      titulo: "Sucesso!",
      mensagem,
    });
  };

  const handleUploadDocumento = () => {
    if (!uuidPaciente) {
      mostrarErro("Paciente não identificado.");
      return;
    }

    if (enviandoDocumento || carregandoDocumentos || documentoEmOperacao)
      return;

    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".pdf,application/pdf";
    input.multiple = false;

    input.onchange = async () => {
      const arquivo = input.files?.[0];
      if (!arquivo) return;

      if (arquivo.type !== "application/pdf") {
        mostrarAviso("Selecione apenas arquivos PDF.");
        return;
      }
      const limite = 5 * 1024 * 1024;
      if (arquivo.size > limite) {
        mostrarAviso("O arquivo deve possuir no máximo 5 MB.");
        return;
      }

      try {
        setEnviandoDocumento(true);
        const novoDocumento = await enviarDocumento(uuidPaciente, arquivo);
        setDocumentos((anteriores) => [novoDocumento, ...anteriores]);
        mostrarSucesso("Documento enviado com sucesso.");
      } catch (error) {
        mostrarErro(
          error instanceof Error ? error.message : "Erro ao enviar documento.",
        );
      } finally {
        setEnviandoDocumento(false);
      }
    };
    input.click();
  };
  const handleBaixarDocumento = async (uuidDocumento: string) => {
    if (!uuidPaciente || documentoEmOperacao) return;

    try {
      setDocumentoEmOperacao(uuidDocumento);

      const resposta = await baixarDocumento(uuidPaciente, uuidDocumento);

      const link = document.createElement("a");

      link.href = resposta.url;
      link.download = resposta.nome_arquivo;
      link.rel = "noopener noreferrer";

      document.body.appendChild(link);

      link.click();
      link.remove();
    } catch (error) {
      mostrarErro(
        error instanceof Error ? error.message : "Erro ao baixar documento.",
      );
    } finally {
      setDocumentoEmOperacao(null);
    }
  };

  const handleExcluirDocumento = async (documento: DocumentoPaciente) => {
    if (!uuidPaciente || documentoEmOperacao) return;
    try {
      setDocumentoEmOperacao(documento.uuid);
      await excluirDocumento(uuidPaciente, documento.uuid);
      setDocumentos((anteriores) =>
        anteriores.filter((item) => item.uuid !== documento.uuid),
      );
      mostrarSucesso("Documento excluído com sucesso.");
    } catch (error) {
      mostrarErro(
        error instanceof Error ? error.message : "Erro ao excluir documento.",
      );
    } finally {
      setDocumentoEmOperacao(null);
    }
  };
  const confirmarExclusao = (documento: DocumentoPaciente) => {
    setFeedback({
      tipo: "confirmacao",
      titulo: "Excluir documento?",
      mensagem:
        `Deseja realmente excluir o documento ` +
        `"${documento.nome_arquivo}"?\n\n` +
        "Esta ação não poderá ser desfeita.",

      textoConfirmar: "Excluir",

      onConfirmar: () => handleExcluirDocumento(documento),
    });
  };
  const carregarPesos = useCallback(async () => {
    if (!id) return;

    const requestId = ++pesoLoadRequest.current;
    try {
      const dados = await buscarMedicoesDoPaciente(id);
      if (requestId === pesoLoadRequest.current) {
        setPesos(dados);
      }
    } catch (error) {
      if (requestId === pesoLoadRequest.current) {
        console.error("Erro ao carregar medições do paciente:", error);
      }
    }
  }, [id]);

  useEffect(() => {
    void carregarPesos();
    return () => {
      pesoLoadRequest.current += 1;
    };
  }, [carregarPesos]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardContent}
      showsVerticalScrollIndicator={false}
    >
      <HeaderProntuario
        nomePct={nome}
        idadePct={idade}
        idPct={uuidPaciente}
        objetivoPct={objetivo}
      />

      <NavProntuario activeTab={activeTab} onTabChange={setActiveTab} />

      <View>
        {activeTab === "Diário e Evolução" && (
          <View>
            <EvolucaoDoPeso pesos={pesos} />
            <DiarioDeDieta />
            <PlanoAlimentarAcoes
              possuiPlano={ultimoPlano !== null}
              carregando={carregandoPlano}
              erroConsulta={erroConsultaPlano}
              onCriarDieta={criarNovaDieta}
              onAdaptarPlano={() => {
                if (!ultimoPlano || !uuidPaciente) return;

                router.push({
                  pathname: "/nutricionista/planoAlimentar",
                  params: {
                    pacienteId: uuidPaciente,
                    nome: nome ?? "",
                    objetivo: objetivo ?? "",
                    modo: "adaptar",
                  },
                });
              }}
            />
          </View>
        )}

        {activeTab === "Gastos Energéticos" && (
          <GastosEnergeticos uuidPaciente={uuidPaciente}  onMedicaoSalva={carregarPesos} />
        )}

        {activeTab === "Metas Nutricionais" && (
          <MetasNutricionais uuidPaciente={uuidPaciente} nomePaciente={nome} />
        )}

        {activeTab === "Anotações Privadas" && (
          <View style={styles.blocoAP}>
            <View style={{ flexDirection: "row", gap: 20 }}>
              <Ionicons name="lock-closed-outline" size={20} color="#333" />
              <Text style={styles.titleAP}>
                Anotações Privadas (Nutricionista)
              </Text>
            </View>

            <TextInput
              style={styles.inputAP}
              multiline
              onChangeText={(text) => onChangeText(text)}
              value={value}
            />

            <Pressable
              onPress={() => console.log("teste adicionar anotação")}
              style={styles.buttonAP}
            >
              <Text style={[styles.titleAP, { color: "#ffff" }]}>
                Adicionar
              </Text>
            </Pressable>
          </View>
        )}

        {activeTab === "Documentos" && (
          <View style={styles.blocoD}>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.titleD}>Documentos do Paciente</Text>
              <Text style={[styles.descriptionD, { marginLeft: "auto" }]}>
                {carregandoDocumentos
                  ? "Carregando..."
                  : erroDocumentos
                    ? "Indisponível"
                    : `${documentos.length} ${
                        documentos.length === 1 ? "arquivo" : "arquivos"
                      }`}
              </Text>
            </View>

            <Pressable
              style={[
                styles.buttonD,
                (enviandoDocumento || carregandoDocumentos) && {
                  opacity: 0.5,
                },
              ]}
              onPress={handleUploadDocumento}
              disabled={enviandoDocumento || carregandoDocumentos}
            >
              <View style={{ flexDirection: "row", gap: 7 }}>
                <Text style={[styles.descriptionD, { color: "#ffffff" }]}>
                  {enviandoDocumento
                    ? "Enviando documento..."
                    : "Upload de PDF"}
                </Text>
                {!enviandoDocumento && (
                  <Ionicons name="add" size={20} color="#FFFFFF" />
                )}
              </View>
            </Pressable>

            {carregandoDocumentos ? (
              <Text style={styles.descriptionD}>Carregando documentos...</Text>
            ) : erroDocumentos ? (
              <Text style={{ color: "#DC2626" }}>{erroDocumentos}</Text>
            ) : documentos.length === 0 ? (
              <Text
                style={[
                  styles.descriptionD,
                  {
                    textAlign: "center",
                    paddingVertical: 30,
                  },
                ]}
              >
                Nenhum documento cadastrado.
              </Text>
            ) : (
              documentos.map((documento) => (
                <DocContainer
                  key={documento.uuid}
                  nomeDoc={documento.nome_arquivo}
                  dataDoc={new Date(documento.data_upload).toLocaleDateString(
                    "pt-BR",
                  )}
                  onBaixar={() => handleBaixarDocumento(documento.uuid)}
                  onExcluir={() => confirmarExclusao(documento)}
                  desabilitado={
                    documentoEmOperacao !== null || enviandoDocumento
                  }
                />
              ))
            )}
          </View>
        )}
      </View>
      {feedback && (
        <ModalFeedback
          {...feedback}
          visivel={true}
          carregando={
            feedback.tipo === "confirmacao" && documentoEmOperacao !== null
          }
          onFechar={() => setFeedback(null)}
        />
      )}
    </ScrollView>
  );
}
