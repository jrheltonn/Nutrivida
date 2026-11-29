import { fetchAutenticado } from "@/services/autenticacao";
import { API_URL } from "@/config/api";

// Tipo que representa um documento do banco de dados
export interface DocumentoPaciente {
  uuid: string;
  uuid_paciente: string;
  nome_arquivo: string;
  caminho_arquivo: string;
  tamanho_bytes: number;
  data_upload: string;
}

// Tipo retornado pelo endpoint de download
export interface DocumentoDownload {
  nome_arquivo: string;
  url: string;
  expira_em: number;
}

// Tipo retornado pelo endpoint de exclusão
export interface DocumentoExcluido {
  mensagem: string;
  uuid: string;
}

const API = `${API_URL}/documentos`;

// Verificação das respostas do backend
async function verificarResposta(response: Response) {
  if (!response.ok) {
    const erro = await response.json().catch(() => null);
    const mensagem = Array.isArray(erro?.message)
      ? erro.message.join("\n")
      : erro?.message;

    throw new Error(mensagem ?? "Erro ao processar documento.");
  }

  return response.json();
}
// Upload de PDF
export async function enviarDocumento(
  uuidPaciente: string,
  arquivo: File,
): Promise<DocumentoPaciente> {
  const formData = new FormData();

  formData.append("arquivo", arquivo);

  const response = await fetchAutenticado(`${API}/${uuidPaciente}`, {
    method: "POST",
    body: formData,
  });
  return verificarResposta(response);
}
// Listagem de documentos
export async function listarDocumentos(
  uuidPaciente: string,
): Promise<DocumentoPaciente[]> {
  const response = await fetchAutenticado(`${API}/${uuidPaciente}`, {
    method: "GET",
  });

  return verificarResposta(response);
}
// Download de documento
export async function baixarDocumento(
  uuidPaciente: string,
  uuidDocumento: string,
): Promise<DocumentoDownload> {
  const response = await fetchAutenticado(
    `${API}/${uuidPaciente}/${uuidDocumento}/download`,
    {
      method: "GET",
    },
  );

  return verificarResposta(response);
}
// Exclusão de documento
export async function excluirDocumento(
  uuidPaciente: string,
  uuidDocumento: string,
): Promise<DocumentoExcluido> {
  const response = await fetchAutenticado(
    `${API}/${uuidPaciente}/${uuidDocumento}`,
    {
      method: "DELETE",
    },
  );
  return verificarResposta(response);
}
