import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from "@react-pdf/renderer";

import type {
  ConfiguracaoDieta,
  DiaDaSemana,
  PlanoSemanal,
  TipoRefeicao,
} from "@/types/planoAlimentar";

export type DadosCabecalhoPdf = {
  pacienteNome?: string;
  nutricionistaNome?: string;
  crn?: string;
};

// Dias da semana
const DIAS: DiaDaSemana[] = [
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sábado",
  "Domingo",
];

//Refeições
const REFEICOES: TipoRefeicao[] = [
  "cafe_da_manha",
  "brunch",
  "almoco",
  "lanche_tarde",
  "jantar",
  "lanche_noite",
  "ceia",
];

const TITULOS: Record<(typeof REFEICOES)[number], string> = {
  cafe_da_manha: "Café da manhã",
  brunch: "Brunch",
  almoco: "Almoço",
  lanche_tarde: "Lanche da tarde",
  jantar: "Jantar",
  lanche_noite: "Lanche da noite",
  ceia: "Ceia",
} as const;

// formato das gramas
function formatarQuantidade(valor: number): string {
  return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 }).format(valor)} g`;
}

function mostrarRefeicao(
  refeicao: NonNullable<PlanoSemanal["refeicoes"][TipoRefeicao]>,
  tipo: TipoRefeicao,
) {
  return (
    <View key={tipo} style={styles.blocoRefeicao} wrap={false}>
      <View style={styles.cabecalhoRefeicao}>
        <Text style={styles.nomeRefeicao}>{TITULOS[tipo]}</Text>
        <Text style={styles.horario}>{refeicao.horario}</Text>
      </View>
      {refeicao.alimentos.map((alimento, i) => (
        <View key={`${alimento.id}-${i}`}>
          <View style={styles.alimento}>
            <Text style={styles.nomeAlimento}>{alimento.nome}</Text>
            <Text style={styles.quantidade}>
              {formatarQuantidade(alimento.quantidade)}
            </Text>
          </View>
          {alimento.substitutos.length > 0 && (
            <View style={styles.substituicoes}>
              <Text style={styles.subtituloSub}>
                SUBSTITUIÇÕES PARA {alimento.nome.toLocaleUpperCase("pt-BR")}
              </Text>
              {alimento.substitutos.map((sub, j) => (
                <Text key={`${sub.id}-${j}`} style={styles.textoSub}>
                  {sub.nome} — {formatarQuantidade(sub.quantidade)}
                </Text>
              ))}
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

function PlanoPdf({
  plano,
  dados,
}: {
  plano: ConfiguracaoDieta;
  dados: DadosCabecalhoPdf;
}) {
  const dataEmissao = new Date().toLocaleDateString("pt-BR");
  return (
    <Document
      title="Plano alimentar semanal"
      author={dados.nutricionistaNome || "Plano alimentar"}
    >
      <Page size="A4" style={styles.pagina} wrap>
        <View style={styles.superior}>
          <Text style={styles.marca}>NUTRI / PLANO PERSONALIZADO</Text>
          <Text style={styles.titulo}>Plano Alimentar</Text>
          <Text style={styles.subtitulo}>
            Organização semanal das refeições
          </Text>
          <View style={styles.dados}>
            {dados.pacienteNome ? (
              <View style={styles.dado}>
                <Text style={styles.dadoRotulo}>PACIENTE</Text>
                <Text style={styles.dadoValor}>{dados.pacienteNome}</Text>
              </View>
            ) : null}
            <View style={styles.dado}>
              <Text style={styles.dadoRotulo}>DATA DE EMISSÃO</Text>
              <Text style={styles.dadoValor}>{dataEmissao}</Text>
            </View>
            {dados.nutricionistaNome ? (
              <View style={styles.dado}>
                <Text style={styles.dadoRotulo}>NUTRICIONISTA</Text>
                <Text style={styles.dadoValor}>{dados.nutricionistaNome}</Text>
              </View>
            ) : null}
            {dados.crn ? (
              <View style={styles.dado}>
                <Text style={styles.dadoRotulo}>CRN</Text>
                <Text style={styles.dadoValor}>{dados.crn}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {plano.configuracoes.map((config, indice) => {
          const diasOrdenados = DIAS.filter((dia) => config.dias.includes(dia));
          return (
            <View style={styles.blocoDias} key={config.id || String(indice)}>
              <View wrap={false}>
                <Text style={styles.tituloDias}>
                  {diasOrdenados.join(" • ")}
                </Text>
                <Text style={styles.introducaoDias}>
                  Refeições e horários definidos para estes dias
                </Text>
              </View>
              {REFEICOES.map((tipo) => {
                const refeicao = config.refeicoes[tipo];
                return refeicao && refeicao.alimentos.length > 0
                  ? mostrarRefeicao(refeicao, tipo)
                  : null;
              })}
            </View>
          );
        })}

        <View style={styles.rodape} fixed>
          <Text style={styles.rodapeTexto}>
            Plano alimentar individualizado
          </Text>
          <Text
            style={styles.rodapeTexto}
            render={({ pageNumber, totalPages }) =>
              `Página ${pageNumber} de ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}

//Download do pdf quando clica em salvar
export async function baixarPdfPlanoAlimentar(
  plano: ConfiguracaoDieta,
  dados: DadosCabecalhoPdf = {},
): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error(
      "O download deste PDF está disponível na versão web do aplicativo.",
    );
  }
  const blob = await pdf(<PlanoPdf plano={plano} dados={dados} />).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const nomePaciente = (dados.pacienteNome || "paciente")
    .trim()
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, "-");

  link.download = `plano-alimentar-${nomePaciente}.pdf`;
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
}

//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  pagina: {
    paddingTop: 36,
    paddingHorizontal: 46,
    paddingBottom: 48,
    backgroundColor: "#FFFFFF",
    color: "#26332C",
    fontFamily: "Helvetica",
    fontSize: 9,
  },
  superior: {
    paddingBottom: 13,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#DCE5DE",
  },
  marca: {
    color: "#577365",
    fontSize: 8,
    letterSpacing: 1.4,
    marginBottom: 7,
  },
  titulo: {
    color: "#285849",
    fontSize: 21,
    fontFamily: "Helvetica-Bold",
    marginBottom: 5,
  },
  subtitulo: {
    color: "#66746C",
    fontSize: 9,
  },
  dados: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 13,
    gap: 9,
  },
  dado: {
    width: "47%",
    marginBottom: 4,
  },
  dadoRotulo: {
    fontSize: 7,
    color: "#78867E",
    marginBottom: 3,
  },
  dadoValor: {
    fontSize: 9,
    color: "#26332C",
  },
  blocoDias: { marginBottom: 16 },
  tituloDias: {
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
    color: "#285849",
    marginBottom: 5,
  },
  introducaoDias: {
    color: "#748178",
    fontSize: 8,
    marginBottom: 12,
  },
  blocoRefeicao: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#DCE5DE",
    borderRadius: 4,
  },
  cabecalhoRefeicao: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 9,
    paddingHorizontal: 11,
    backgroundColor: "#EEF4F0",
  },
  nomeRefeicao: {
    fontFamily: "Helvetica-Bold",
    color: "#285849",
    fontSize: 10,
  },
  horario: {
    color: "#285849",
    fontSize: 9,
  },
  alimento: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5ECE6",
  },
  nomeAlimento: {
    flex: 1,
    paddingRight: 14,
    lineHeight: 1.35,
  },
  quantidade: {
    minWidth: 58,
    textAlign: "right",
    fontFamily: "Helvetica-Bold",
  },
  substituicoes: {
    paddingVertical: 7,
    paddingHorizontal: 11,
    backgroundColor: "#F7F9F7",
  },
  subtituloSub: {
    fontSize: 7.5,
    color: "#577365",
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
  },
  textoSub: {
    color: "#55645B",
    fontSize: 8,
    lineHeight: 1.5,
    marginBottom: 2,
  },
  rodape: {
    position: "absolute",
    bottom: 23,
    left: 46,
    right: 46,
    borderTopWidth: 1,
    borderTopColor: "#DCE5DE",
    paddingTop: 7,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rodapeTexto: {
    fontSize: 7,
    color: "#78867E",
  },
});
