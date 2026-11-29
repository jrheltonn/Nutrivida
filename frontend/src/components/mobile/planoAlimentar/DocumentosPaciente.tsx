import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Linking,
  Platform,
} from "react-native";

import { useState, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./DocumentosPaciente.styles";

import {
  listarDocumentos,
  baixarDocumento,
  type DocumentoPaciente,
} from "@/services/documentos";

interface Props {
  uuidPaciente: string;
}

export default function DocumentosPaciente({ uuidPaciente }: Props) {
  const [documentos, setDocumentos] = useState<DocumentoPaciente[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [erroDownload, setErroDownload] = useState<string | null>(null);
  const [baixandoDocumento, setBaixandoDocumento] = useState<string | null>(
    null,
  );

  // Buscar documentos do paciente
  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      async function carregarDocumentos() {
        setCarregando(true);
        setErro(null);
        setErroDownload(null);
        setDocumentos([]);
        try {
          const resposta = await listarDocumentos(uuidPaciente);
          if (ativo) {
            setDocumentos(resposta);
          }
        } catch (error) {
          if (ativo) {
            setErro(
              error instanceof Error
                ? error.message
                : "Erro ao carregar documentos.",
            );
          }
        } finally {
          if (ativo) {
            setCarregando(false);
          }
        }
      }
      carregarDocumentos();

      return () => {
        ativo = false;
      };
    }, [uuidPaciente]),
  );

  // Download do documento
  const handleBaixarDocumento = async (uuidDocumento: string) => {
    if (baixandoDocumento) return;
    try {
      setBaixandoDocumento(uuidDocumento);
      setErroDownload(null);
      const resposta = await baixarDocumento(uuidPaciente, uuidDocumento);

      if (Platform.OS === "web") {
        const link = document.createElement("a");

        link.href = resposta.url;
        link.download = resposta.nome_arquivo;
        link.rel = "noopener noreferrer";

        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        await Linking.openURL(resposta.url);
      }
    } catch (error) {
      setErroDownload(
        error instanceof Error ? error.message : "Erro ao baixar documento.",
      );
    } finally {
      setBaixandoDocumento(null);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Documentos da Nutricionista</Text>

        {!carregando && !erro && (
          <Text style={styles.quantidade}>
            {documentos.length}{" "}
            {documentos.length === 1 ? "arquivo" : "arquivos"}
          </Text>
        )}
      </View>

      <Text style={styles.descricao}>
        Acesse os materiais enviados pela sua nutricionista.
      </Text>

      {erroDownload && <Text style={styles.erro}>{erroDownload}</Text>}

      {carregando ? (
        <ActivityIndicator color="#26735D" style={{ marginVertical: 20 }} />
      ) : erro ? (
        <Text style={styles.erro}>{erro}</Text>
      ) : documentos.length === 0 ? (
        <View style={styles.containerVazio}>
          <Ionicons name="folder-open-outline" size={38} color="#82A990" />

          <Text style={styles.tituloVazio}>Nenhum documento disponível</Text>

          <Text style={styles.descricaoVazio}>
            Os materiais enviados pela sua nutricionista aparecerão aqui.
          </Text>
        </View>
      ) : (
        <View style={styles.lista}>
          {documentos.map((documento) => (
            <View key={documento.uuid} style={styles.documento}>
              <View style={styles.iconeContainer}>
                <Ionicons
                  name="document-text-outline"
                  size={25}
                  color="#26735D"
                />
              </View>

              <View style={styles.informacoes}>
                <Text style={styles.nomeDocumento}>
                  {documento.nome_arquivo}
                </Text>

                <Text style={styles.dataDocumento}>
                  PDF ·{" "}
                  {new Date(documento.data_upload).toLocaleDateString("pt-BR")}
                </Text>
              </View>

              <Pressable
                style={styles.botaoDownload}
                disabled={baixandoDocumento !== null}
                accessibilityLabel={`Baixar ${documento.nome_arquivo}`}
                onPress={() => handleBaixarDocumento(documento.uuid)}
              >
                {baixandoDocumento === documento.uuid ? (
                  <ActivityIndicator color="#26735D" size="small" />
                ) : (
                  <Ionicons name="download-outline" size={25} color="#26735D" />
                )}
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
