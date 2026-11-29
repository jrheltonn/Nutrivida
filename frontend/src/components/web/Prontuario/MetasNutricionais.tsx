import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Svg, { Circle } from "react-native-svg";

import { styles } from "./MetasNutricionais.styles";
import {
  atualizarMetasDoPaciente,
  buscarMetasDoPaciente,
} from "@/services/paciente";
import {
  calcularGastoEnergetico,
  buscarUltimoGastoEnergetico,
} from "@/services/gastosEnergeticos";
import type { Plano } from "@/types/paciente";

const MACROS = [
  { chave: "proteina", nome: "Proteínas", cor: "#3B82F6", kcalPorGrama: 4 },
  { chave: "carbo", nome: "Carboidratos", cor: "#10B981", kcalPorGrama: 4 },
  { chave: "gordura", nome: "Lipídios", cor: "#F59E0B", kcalPorGrama: 9 },
] as const;

type ChaveMacro = (typeof MACROS)[number]["chave"];
type Percentuais = Record<ChaveMacro, number>;
type OrigemGet = "calculado" | "manual";

type Formulario = {
  get: string;
  ajuste: string;
  pct: Percentuais;
  hidratacao: string;
  origemGet: OrigemGet;
};

type Feedback = { tipo: "sucesso" | "erro" | "aviso"; texto: string } | null;

const PCT_PADRAO: Percentuais = { proteina: 25, carbo: 50, gordura: 25 };

const FORM_VAZIO: Formulario = {
  get: "",
  ajuste: "0",
  pct: PCT_PADRAO,
  hidratacao: "",
  origemGet: "manual",
};

const ATALHOS_AJUSTE = [
  { rotulo: "Déficit", valor: -400, icone: "trending-down" },
  { rotulo: "Manutenção", valor: 0, icone: "minus" },
  { rotulo: "Superávit", valor: 300, icone: "trending-up" },
] as const;

const ATALHOS_AGUA = [2000, 2500, 3000];

const fmt = (n: number) => Math.round(n).toLocaleString("pt-BR");

function paraNumero(texto: string): number | null {
  if (texto.trim() === "" || texto.trim() === "-") return null;
  const n = Number(texto.replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function limpar(texto: string, permitirNegativo: boolean): string {
  let v = texto.replace(/[^0-9,.\-]/g, "");
  const negativo = permitirNegativo && v.startsWith("-");
  v = v.replace(/-/g, "");
  return (negativo ? "-" : "") + v;
}

function calcularGramas(
  vet: number,
  pct: Percentuais,
): Record<ChaveMacro, number> {
  const r = {} as Record<ChaveMacro, number>;
  MACROS.forEach((m) => {
    r[m.chave] = Math.max(
      0,
      Math.round((vet * (pct[m.chave] / 100)) / m.kcalPorGrama),
    );
  });
  return r;
}

//Metas salvas só têm gramas, então os percentuais voltam aproximados
function percentuaisDasMetas(m: Plano): Percentuais | null {
  const vet = Number(m.caloriaMeta) || 0;
  if (vet <= 0) return null;
  const p: Percentuais = {
    proteina: Math.round(((Number(m.proteinaMeta) || 0) * 4 * 100) / vet),
    carbo: Math.round(((Number(m.carboMeta) || 0) * 4 * 100) / vet),
    gordura: Math.round(((Number(m.gorduraMeta) || 0) * 9 * 100) / vet),
  };
  const dif = 100 - (p.proteina + p.carbo + p.gordura);
  if (Math.abs(dif) <= 3) p.carbo += dif; //absorve o erro de arredondamento
  return p;
}

function TituloCard({
  icone,
  titulo,
  descricao,
}: {
  icone: React.ComponentProps<typeof Feather>["name"];
  titulo: string;
  descricao: string;
}) {
  return (
    <View style={styles.tituloCard}>
      <View style={styles.iconeCard}>
        <Feather name={icone} size={19} color="#10B981" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{titulo}</Text>
        <Text style={styles.cardDescription}>{descricao}</Text>
      </View>
    </View>
  );
}

function CampoNumero({
  rotulo,
  ajuda,
  valor,
  onChange,
  sufixo,
  placeholder,
  permitirNegativo = false,
}: {
  rotulo: string;
  ajuda?: string;
  valor: string;
  onChange: (v: string) => void;
  sufixo: string;
  placeholder?: string;
  permitirNegativo?: boolean;
}) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>{rotulo}</Text>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.inputField}
          value={valor}
          onChangeText={(t) => onChange(limpar(t, permitirNegativo))}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          keyboardType="numeric"
          inputMode="decimal"
        />
        <Text style={styles.sufixo}>{sufixo}</Text>
      </View>
      {ajuda ? <Text style={styles.ajuda}>{ajuda}</Text> : null}
    </View>
  );
}

function Chip({
  rotulo,
  ativo,
  onPress,
  icone,
}: {
  rotulo: string;
  ativo: boolean;
  onPress: () => void;
  icone?: React.ComponentProps<typeof Feather>["name"];
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, ativo && styles.chipAtivo]}
      accessibilityRole="button"
      accessibilityState={{ selected: ativo }}
    >
      {icone ? (
        <Feather name={icone} size={14} color={ativo ? "#059669" : "#6B7280"} />
      ) : null}
      <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>
        {rotulo}
      </Text>
    </Pressable>
  );
}

//Clique ou arraste na barra
function Slider({
  valor,
  onChange,
  cor,
  rotulo,
}: {
  valor: number;
  onChange: (v: number) => void;
  cor: string;
  rotulo: string;
}) {
  const [largura, setLargura] = useState(0);
  const atualizar = (x: number) => {
    if (!largura) return;
    onChange(Math.round(Math.min(Math.max(x / largura, 0), 1) * 100));
  };
  return (
    <View
      style={styles.sliderArea}
      onLayout={(e) => setLargura(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={(e) => atualizar(e.nativeEvent.locationX)}
      onResponderMove={(e) => atualizar(e.nativeEvent.locationX)}
      accessibilityRole="adjustable"
      accessibilityLabel={rotulo}
      accessibilityValue={{ min: 0, max: 100, now: valor }}
    >
      <View pointerEvents="none" style={styles.sliderInterno}>
        <View style={styles.sliderTrilho} />
        <View
          style={[
            styles.sliderPreenchido,
            { width: `${valor}%`, backgroundColor: cor },
          ]}
        />
        <View
          style={[
            styles.sliderBolinha,
            { left: `${valor}%`, borderColor: cor },
          ]}
        />
      </View>
    </View>
  );
}

function Rosca({ pct, vet }: { pct: Percentuais; vet: number | null }) {
  const tamanho = 168;
  const traco = 22;
  const raio = (tamanho - traco) / 2;
  const circ = 2 * Math.PI * raio;
  const soma = MACROS.reduce((a, m) => a + pct[m.chave], 0);
  const base = Math.max(soma, 100);
  let acumulado = 0;
  return (
    <View
      style={{
        width: tamanho,
        height: tamanho,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg
        width={tamanho}
        height={tamanho}
        style={{ transform: [{ rotate: "-90deg" }] }}
      >
        <Circle
          cx={tamanho / 2}
          cy={tamanho / 2}
          r={raio}
          stroke="#EEF2F6"
          strokeWidth={traco}
          fill="none"
        />
        {MACROS.map((m) => {
          const len = (circ * pct[m.chave]) / base;
          const el = (
            <Circle
              key={m.chave}
              cx={tamanho / 2}
              cy={tamanho / 2}
              r={raio}
              stroke={m.cor}
              strokeWidth={traco}
              fill="none"
              strokeDasharray={`${len} ${circ - len}`}
              strokeDashoffset={-acumulado}
            />
          );
          acumulado += len;
          return el;
        })}
      </Svg>
      <View style={{ position: "absolute", alignItems: "center" }}>
        <Text style={styles.roscaValor}>{vet && vet > 0 ? fmt(vet) : "—"}</Text>
        <Text style={styles.roscaUnidade}>kcal por dia</Text>
      </View>
    </View>
  );
}

type Props = {
  uuidPaciente?: string;
  nomePaciente?: string;
};

export default function MetasNutricionais({
  uuidPaciente,
  nomePaciente,
}: Props) {
  const { width } = useWindowDimensions();
  const compacto = width < 1000;

  const [form, setForm] = useState<Formulario>(FORM_VAZIO);
  const [inicial, setInicial] = useState<Formulario>(FORM_VAZIO);
  const [temSalvas, setTemSalvas] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [buscandoGet, setBuscandoGet] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const editar = (parcial: Partial<Formulario>) => {
    setFeedback(null);
    setForm((f) => ({ ...f, ...parcial }));
  };

  const carregar = useCallback(async () => {
    if (!uuidPaciente) return;
    setCarregando(true);
    setFeedback(null);

    const [metasR, gastoR] = await Promise.allSettled([
      buscarMetasDoPaciente(uuidPaciente),
      buscarUltimoGastoEnergetico(uuidPaciente),
    ]);

    const getCalculado =
      gastoR.status === "fulfilled" && gastoR.value !== null
        ? Math.round(gastoR.value.get_kcal)
        : null;
    const metas = metasR.status === "fulfilled" ? metasR.value : null;
    const pctSalvos = metas ? percentuaisDasMetas(metas) : null;

    let novo: Formulario = { ...FORM_VAZIO };
    if (metas && pctSalvos) {
      const vetSalvo = Math.round(Number(metas.caloriaMeta));
      const getBase = getCalculado ?? vetSalvo;
      novo = {
        get: String(getBase),
        ajuste: String(vetSalvo - getBase),
        pct: pctSalvos,
        hidratacao: metas.hidratacaoMeta
          ? String(Math.round(Number(metas.hidratacaoMeta)))
          : "",
        origemGet: getCalculado !== null ? "calculado" : "manual",
      };
      setTemSalvas(true);
    } else {
      setTemSalvas(false);
      if (getCalculado !== null)
        novo = { ...novo, get: String(getCalculado), origemGet: "calculado" };
      if (metas && Number(metas.hidratacaoMeta) > 0)
        novo.hidratacao = String(Math.round(Number(metas.hidratacaoMeta)));
    }

    setForm(novo);
    setInicial(novo);
    if (metasR.status === "rejected") {
      setFeedback({
        tipo: "aviso",
        texto:
          "Não conseguimos carregar as metas já salvas deste paciente. Você ainda pode definir novas metas, mas elas vão substituir as atuais.",
      });
    }
    setCarregando(false);
  }, [uuidPaciente]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const usarGetDoCalculo = async () => {
    if (!uuidPaciente || buscandoGet) return;
    setBuscandoGet(true);
    try {
      const gasto = await buscarUltimoGastoEnergetico(uuidPaciente);
      if (!gasto) {
        setFeedback({
          tipo: "aviso",
          texto: "O paciente ainda não possui um cálculo energético salvo.",
        });
        return;
      }
      editar({
        get: String(Math.round(gasto.get_kcal)),
        origemGet: "calculado",
      });
    } catch {
      setFeedback({
        tipo: "erro",
        texto:
          "Não foi possível obter o gasto energético deste paciente. Calcule-o na tela de Gastos Energéticos ou digite o valor manualmente.",
      });
    } finally {
      setBuscandoGet(false);
    }
  };

  const getNum = paraNumero(form.get);
  const ajusteNum = paraNumero(form.ajuste) ?? 0;
  const vet = getNum !== null ? Math.round(getNum + ajusteNum) : null;
  const soma = MACROS.reduce((a, m) => a + form.pct[m.chave], 0);
  const gramas = useMemo(
    () => (vet && vet > 0 ? calcularGramas(vet, form.pct) : null),
    [vet, form.pct],
  );
  const hidNum = paraNumero(form.hidratacao);

  const problema: string | null =
    getNum === null || getNum < 0
      ? "Informe o gasto energético diário do paciente."
      : vet === null || vet <= 0
        ? "A meta calórica precisa ser maior que zero. Revise o ajuste."
        : soma !== 100
          ? `Os percentuais precisam somar 100% (hoje somam ${soma}%).`
          : hidNum === null || hidNum <= 0
            ? "Informe a meta diária de água, em ml."
            : hidNum > 10000
              ? "A meta de água parece alta demais (máximo de 10.000 ml)."
              : null;

  const alterado = JSON.stringify(form) !== JSON.stringify(inicial);
  const podeSalvar = !problema && !enviando && (alterado || !temSalvas);

  const salvar = async () => {
    if (
      !uuidPaciente ||
      !podeSalvar ||
      !gramas ||
      vet === null ||
      hidNum === null
    )
      return;
    const payload: Plano = {
      caloriaMeta: Math.round(vet),
      proteinaMeta: gramas.proteina,
      carboMeta: gramas.carbo,
      gorduraMeta: gramas.gordura,
      hidratacaoMeta: Math.round(hidNum),
    };
    setEnviando(true);
    setFeedback(null);
    try {
      await atualizarMetasDoPaciente(uuidPaciente, payload);
      setInicial(form);
      setTemSalvas(true);
      setFeedback({
        tipo: "sucesso",
        texto: "Metas salvas com sucesso.",
      });
    } catch (e) {
      setFeedback({
        tipo: "erro",
        texto:
          "Não foi possível salvar as metas agora. Verifique a conexão e tente novamente.",
      });
    } finally {
      setEnviando(false);
    }
  };

  if (!uuidPaciente) {
    return (
      <View style={styles.wrapper}>
        <View style={[styles.card, styles.vazio]}>
          <Feather name="user-x" size={28} color="#9CA3AF" />
          <Text style={styles.vazioTitulo}>Nenhum paciente selecionado</Text>
          <Text style={styles.cardDescription}>
            Abra o prontuário de um paciente para definir suas metas
            nutricionais.
          </Text>
        </View>
      </View>
    );
  }

  if (carregando) {
    return (
      <View
        style={[styles.wrapper, { alignItems: "center", paddingVertical: 80 }]}
      >
        <ActivityIndicator color="#10B981" />
        <Text style={[styles.cardDescription, { marginTop: 12 }]}>
          Carregando metas do paciente…
        </Text>
      </View>
    );
  }

  const somaOk = soma === 100;
  const diferenca = 100 - soma;
  const corFeedback = {
    sucesso: {
      bg: "#ECFDF5",
      borda: "#A7F3D0",
      texto: "#047857",
      icone: "check-circle",
    },
    erro: {
      bg: "#FEF2F2",
      borda: "#FECACA",
      texto: "#B91C1C",
      icone: "alert-circle",
    },
    aviso: {
      bg: "#FFFBEB",
      borda: "#FDE68A",
      texto: "#92400E",
      icone: "alert-triangle",
    },
  } as const;

  const cartaoEnergia = (
    <View style={styles.card}>
      <TituloCard
        icone="zap"
        titulo="Energia diária"
        descricao="Parta do gasto energético do paciente e ajuste conforme o objetivo da dieta."
      />

      <View style={styles.linha}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <CampoNumero
            rotulo="Gasto energético diário"
            ajuda={
              form.origemGet === "calculado"
                ? "Calculado na tela de gastos energéticos."
                : "Informado por você."
            }
            valor={form.get}
            onChange={(v) => editar({ get: v, origemGet: "manual" })}
            sufixo="kcal"
            placeholder="Ex.: 2350"
          />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <CampoNumero
            rotulo="Ajuste calórico"
            ajuda="Negativo para emagrecer, positivo para ganhar massa."
            valor={form.ajuste}
            onChange={(v) => editar({ ajuste: v })}
            sufixo="kcal"
            placeholder="0"
            permitirNegativo
          />
        </View>
      </View>

      <Pressable
        onPress={usarGetDoCalculo}
        disabled={buscandoGet}
        style={[styles.linkBotao, buscandoGet && { opacity: 0.6 }]}
        accessibilityRole="button"
      >
        {buscandoGet ? (
          <ActivityIndicator size="small" color="#059669" />
        ) : (
          <Feather name="refresh-cw" size={14} color="#059669" />
        )}
        <Text style={styles.linkBotaoTexto}>
          Usar o gasto energético calculado
        </Text>
      </Pressable>

      <View style={styles.chipsLinha}>
        {ATALHOS_AJUSTE.map((a) => (
          <Chip
            key={a.rotulo}
            icone={a.icone}
            rotulo={`${a.rotulo} ${a.valor > 0 ? "+" : ""}${a.valor === 0 ? "" : a.valor}`.trim()}
            ativo={ajusteNum === a.valor && form.ajuste.trim() !== ""}
            onPress={() => editar({ ajuste: String(a.valor) })}
          />
        ))}
      </View>

      <View style={styles.vetBox}>
        <Text style={styles.vetRotulo}>Meta calórica diária</Text>
        <Text style={styles.vetValor}>
          {vet !== null && vet > 0 ? `${fmt(vet)} kcal` : "—"}
        </Text>
        <Text style={styles.vetConta}>
          {getNum !== null
            ? `${fmt(getNum)} kcal de gasto ${ajusteNum < 0 ? "−" : "+"} ${fmt(Math.abs(ajusteNum))} kcal de ajuste`
            : "Informe o gasto energético para ver a meta calórica."}
        </Text>
      </View>
    </View>
  );

  const cartaoHidratacao = (
    <View style={styles.card}>
      <TituloCard
        icone="droplet"
        titulo="Hidratação"
        descricao="Quantidade de água que o paciente deve beber por dia."
      />
      <View style={{ marginTop: 6 }}>
        <CampoNumero
          rotulo="Meta de água por dia"
          ajuda={
            hidNum && hidNum > 0
              ? `Equivale a ${(hidNum / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} litros por dia.`
              : "Informe em mililitros (1 litro = 1000 ml)."
          }
          valor={form.hidratacao}
          onChange={(v) => editar({ hidratacao: v.replace(/[^0-9]/g, "") })}
          sufixo="ml"
          placeholder="Ex.: 2500"
        />
      </View>
      <View style={styles.chipsLinha}>
        {ATALHOS_AGUA.map((ml) => (
          <Chip
            key={ml}
            rotulo={`${(ml / 1000).toLocaleString("pt-BR")} L`}
            ativo={hidNum === ml}
            onPress={() => editar({ hidratacao: String(ml) })}
          />
        ))}
      </View>
    </View>
  );

  const cartaoMacros = (
    <View style={styles.card}>
      <TituloCard
        icone="sliders"
        titulo="Distribuição de macronutrientes"
        descricao="Defina quanto de cada macro compõe a meta calórica. A soma deve fechar 100%."
      />

      <View style={{ gap: 18, marginTop: 18 }}>
        {MACROS.map((m) => (
          <View key={m.chave}>
            <View style={styles.macroTopo}>
              <View style={[styles.pontoCor, { backgroundColor: m.cor }]} />
              <Text style={styles.macroNome}>{m.nome}</Text>
              <Text style={styles.macroGramas}>
                {gramas ? `${fmt(gramas[m.chave])} g/dia` : "— g/dia"}
              </Text>
              <View style={styles.pctBox}>
                <TextInput
                  style={styles.pctInput}
                  value={String(form.pct[m.chave])}
                  keyboardType="numeric"
                  inputMode="numeric"
                  onChangeText={(t) => {
                    const n = Math.min(
                      100,
                      Math.max(0, parseInt(t.replace(/[^0-9]/g, ""), 10) || 0),
                    );
                    editar({ pct: { ...form.pct, [m.chave]: n } });
                  }}
                />
                <Text style={styles.pctSimbolo}>%</Text>
              </View>
            </View>
            <Slider
              rotulo={`Percentual de ${m.nome}`}
              valor={form.pct[m.chave]}
              cor={m.cor}
              onChange={(v) => editar({ pct: { ...form.pct, [m.chave]: v } })}
            />
          </View>
        ))}
      </View>

      <View
        style={[styles.totalBox, somaOk ? styles.totalOk : styles.totalErro]}
      >
        <Feather
          name={somaOk ? "check-circle" : "alert-circle"}
          size={18}
          color={somaOk ? "#059669" : "#B45309"}
        />
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.totalTitulo,
              { color: somaOk ? "#047857" : "#92400E" },
            ]}
          >
            Total distribuído: {soma}%
          </Text>
          <Text
            style={[styles.totalSub, { color: somaOk ? "#059669" : "#B45309" }]}
          >
            {somaOk
              ? "Distribuição fechada em 100%."
              : diferenca > 0
                ? `Faltam ${diferenca}% para fechar 100%.`
                : `Excede em ${Math.abs(diferenca)}% — reduza algum macro.`}
          </Text>
        </View>
      </View>
    </View>
  );

  const cartaoResumo = (
    <View style={styles.card}>
      <TituloCard
        icone="pie-chart"
        titulo="Resumo das metas"
        descricao="É isso que o paciente verá como meta diária no aplicativo."
      />
      <View
        style={[styles.resumoLinha, compacto && { flexDirection: "column" }]}
      >
        <Rosca pct={form.pct} vet={vet} />
        <View style={{ flex: 1, minWidth: 0, gap: 14 }}>
          {MACROS.map((m) => (
            <View key={m.chave} style={styles.legendaItem}>
              <View
                style={[
                  styles.pontoCor,
                  { backgroundColor: m.cor, width: 12, height: 12 },
                ]}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.legendaNome}>{m.nome}</Text>
                <Text style={styles.legendaDetalhe}>
                  {gramas
                    ? `${fmt(gramas[m.chave])} g · ${fmt(gramas[m.chave] * m.kcalPorGrama)} kcal`
                    : "—"}
                </Text>
              </View>
              <Text style={styles.legendaPct}>{form.pct[m.chave]}%</Text>
            </View>
          ))}
          <View style={styles.legendaItem}>
            <Feather
              name="droplet"
              size={14}
              color="#0EA5E9"
              style={{ width: 12 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.legendaNome}>Água</Text>
              <Text style={styles.legendaDetalhe}>
                {hidNum && hidNum > 0 ? `${fmt(hidNum)} ml por dia` : "—"}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  const fb = feedback ? corFeedback[feedback.tipo] : null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.cabecalho}>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.titulo}>
            Metas diárias
            {nomePaciente ? ` de ${nomePaciente.split(" ")[0]}` : ""}
          </Text>
          <Text style={styles.subtitulo}>
            Defina a meta de calorias, macronutrientes e água. Ela aparece na
            tela inicial do aplicativo do paciente.
          </Text>
        </View>
        {alterado ? (
          <View style={styles.selo}>
            <View style={styles.seloPonto} />
            <Text style={styles.seloTexto}>Alterações não salvas</Text>
          </View>
        ) : null}
      </View>

      {fb && feedback ? (
        <View
          style={[
            styles.banner,
            { backgroundColor: fb.bg, borderColor: fb.borda },
          ]}
        >
          <Feather name={fb.icone} size={18} color={fb.texto} />
          <Text style={[styles.bannerTexto, { color: fb.texto }]}>
            {feedback.texto}
          </Text>
        </View>
      ) : null}

      <View style={[styles.grade, compacto && { flexDirection: "column" }]}>
        <View style={styles.coluna}>
          {cartaoEnergia}
          {cartaoHidratacao}
        </View>
        <View style={styles.coluna}>
          {cartaoMacros}
          {cartaoResumo}
        </View>
      </View>

      <View style={styles.rodape}>
        {problema && !enviando ? (
          <Text style={styles.problema}>{problema}</Text>
        ) : !alterado && temSalvas ? (
          <Text style={styles.semAlteracao}>
            Nenhuma alteração para salvar.
          </Text>
        ) : null}

        <Pressable
          onPress={() => {
            setForm(inicial);
            setFeedback(null);
          }}
          disabled={!alterado || enviando}
          style={[
            styles.botaoSecundario,
            (!alterado || enviando) && { opacity: 0.45 },
          ]}
          accessibilityRole="button"
        >
          <Feather name="rotate-ccw" size={16} color="#4B5563" />
          <Text style={styles.botaoSecundarioTexto}>Descartar alterações</Text>
        </Pressable>

        <Pressable
          onPress={salvar}
          disabled={!podeSalvar}
          style={[styles.botaoSalvar, !podeSalvar && styles.botaoSalvarDesab]}
          accessibilityRole="button"
          accessibilityState={{ disabled: !podeSalvar, busy: enviando }}
        >
          {enviando ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Feather name="save" size={17} color="#FFFFFF" />
          )}
          <Text style={styles.botaoSalvarTexto}>
            {enviando ? "Salvando…" : "Salvar metas nutricionais"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
