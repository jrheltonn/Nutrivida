import React, { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import Select from "react-select";

import { styles, selectStyles } from "./GastosEnergeticos.styles";
import { calcularGastoEnergetico, criarGastoEnergetico, salvarGastoEnergetico } from "../../../services/gastosEnergeticos";
import { registrarMedicaoDoPaciente } from "@/services/paciente";

const protocolos = [
  { value: "HarrisBenedict", label: "Harris & Benedict (1919)" },
  { value: "MifflinStJeor", label: "Mifflin-St Jeor" },
];

const niveisAtividade = [
  { value: "Sedentário", label: "Sedentário" },
  { value: "Leve", label: "Levemente ativo" },
  { value: "Moderado", label: "Moderadamente ativo" },
  { value: "Intenso", label: "Muito ativo" },
  { value: "Muito intenso", label: "Extremamente ativo" },
];

const tipos = ["Adulto", "Atleta", "Gestante"];

const fatores: Record<string, number> = {
  "Sedentário": 1.2,
  Leve: 1.375,
  Moderado: 1.55,
  Intenso: 1.725,
  "Muito intenso": 1.9,
};

type Feedback = { tipo: "sucesso" | "erro"; texto: string } | null;

const fmt = (n: number) => Math.round(n).toLocaleString("pt-BR");

function paraNumero(texto: string): number | null {
  const n = Number(texto.replace(",", "."));
  return texto.trim() === "" || !Number.isFinite(n) ? null : n;
}

//mesmas fórmulas do backend, para o resultado aparecer na hora
function calcularTmb(metodo: string, peso: number, altura: number, idade: number, sexo: "M" | "F") {
  if (metodo === "MifflinStJeor") {
    return 10 * peso + 6.25 * altura - 5 * idade + (sexo === "M" ? 5 : -161);
  }
  return sexo === "M"
    ? 88.362 + 13.397 * peso + 4.799 * altura - 5.677 * idade
    : 447.593 + 9.247 * peso + 3.098 * altura - 4.33 * idade;
}

export default function GastosEnergeticos({ uuidPaciente: uuidRecebido }: { uuidPaciente?: string }) {
  const { uuidPaciente: uuidDaRota } = useLocalSearchParams<{ uuidPaciente?: string }>();
  const uuidPaciente = uuidRecebido ?? uuidDaRota;
  const router = useRouter();
  const [tipoSelecionado, setTipoSelecionado] = useState("Adulto");
  const [incluirInjuria, setIncluirInjuria] = useState(false);
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [idade, setIdade] = useState("");
  const [sexo, setSexo] = useState<"M" | "F" | null>(null);
  const [metodo, setMetodo] = useState(protocolos[0].value);
  const [nivel, setNivel] = useState("Moderado");
  const [dataCalculo, setDataCalculo] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [carregou, setCarregou] = useState(false);
  const [semRegistro, setSemRegistro] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  useEffect(() => {
    const carregar = async () => {
      if (!uuidPaciente) {
        setCarregando(false);
        return;
      }
      try {
        const dados = await calcularGastoEnergetico(uuidPaciente);
        setAltura(String(dados.altura_cm / 100).replace(".", ","));
        setPeso(String(dados.peso_kg).replace(".", ","));
        setIdade(String(dados.idade_anos));
        setSexo(dados.sexo_calculo);
        setMetodo(dados.metodo);
        setNivel(dados.nivel_atividade);
        setDataCalculo(dados.data_calculo);
        setCarregou(true);
      } catch (error) {
        const mensagem = error instanceof Error ? error.message : "";
        if (mensagem.includes("Nenhum cálculo")) {
          //paciente ainda sem cálculo: formulário em branco
          setSemRegistro(true);
          setCarregou(true);
        } else {
          setFeedback({ tipo: "erro", texto: "Não foi possível carregar os dados do paciente." });
        }
      } finally {
        setCarregando(false);
      }
    };
    carregar();
  }, [uuidPaciente]);

  const alturaNum = paraNumero(altura);
  const alturaCm = alturaNum === null ? null : alturaNum > 3 ? alturaNum : alturaNum * 100;
  const pesoNum = paraNumero(peso);
  const idadeNum = idade === "" ? null : parseInt(idade, 10);
  const fator = fatores[nivel] ?? 1.55;

  const problema = !uuidPaciente
    ? "Paciente não identificado. Abra esta tela pelo prontuário do paciente."
    : alturaCm === null || alturaCm < 50 || alturaCm > 250
      ? "Informe uma altura válida (ex.: 1,70 m)."
      : pesoNum === null || pesoNum < 20 || pesoNum > 400
        ? "Informe um peso válido, em kg."
        : idadeNum === null || idadeNum < 1 || idadeNum > 120
          ? "Informe a idade em anos."
          : sexo === null
            ? "Selecione o sexo do paciente."
            : null;

  const tmb =
    !problema && sexo && alturaCm !== null && pesoNum !== null && idadeNum !== null
      ? calcularTmb(metodo, pesoNum, alturaCm, idadeNum, sexo)
      : null;
  const get = tmb !== null ? tmb * fator : null;
  const podeSalvar = !problema && !salvando && carregou;

  const salvar = async () => {
    if (!podeSalvar || !uuidPaciente || !sexo || tmb === null || get === null) return;
    setSalvando(true);
    setFeedback(null);
    try {
      if (semRegistro) {
        await criarGastoEnergetico(uuidPaciente);
        setSemRegistro(false);
      }
      await salvarGastoEnergetico({
        uuid_paciente: uuidPaciente,
        data_calculo: new Date().toISOString(),
        peso_kg: pesoNum as number,
        altura_cm: alturaCm as number,
        idade_anos: idadeNum as number,
        sexo_calculo: sexo,
        metodo: metodo as "HarrisBenedict" | "MifflinStJeor",
        fator_atividade: fator,
        tmb_kcal: tmb,
        get_kcal: get,
      });
      setDataCalculo(new Date().toISOString());
      setFeedback({ tipo: "sucesso", texto: "Gasto energético salvo com sucesso." });
    } catch (error) {
      setFeedback({
        tipo: "erro",
        texto: error instanceof Error ? error.message : "Não foi possível salvar. Tente novamente.",
      });
    } finally {
      setSalvando(false);
    }
  };

  const [salvandoMedicao, setSalvandoMedicao] = useState(false);

  const salvarMedicao = async () => {
    if (!uuidPaciente) return;

    const alturaNum = paraNumero(altura);
    const alturaCm = alturaNum === null ? null : alturaNum > 3 ? alturaNum : alturaNum * 100;
    const pesoNum = paraNumero(peso);

    if (pesoNum === null || pesoNum <= 0) {
      setFeedback({ tipo: "erro", texto: "Informe um peso válido para salvar a medição." });
      return;
    }

    setSalvandoMedicao(true);
    setFeedback(null);
    try {
      await registrarMedicaoDoPaciente(uuidPaciente, {
        data_medicao: new Date().toISOString().slice(0, 10),
        peso_kg: pesoNum,
        altura_cm: alturaCm ?? undefined,
      });
      setFeedback({ tipo: "sucesso", texto: "Medição salva com sucesso." });
    } catch (error) {
      setFeedback({
        tipo: "erro",
        texto: error instanceof Error ? error.message : "Não foi possível salvar a medição.",
      });
    } finally {
      setSalvandoMedicao(false);
    }
  };


  if (carregando) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator color="#10B981" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Cadastrar Gastos Energéticos</Text>

          <Text style={styles.subtitle}>
            Calcule e registre a necessidade energética do paciente.
          </Text>
        </View>
      </View>

      {feedback && (
        <View style={[styles.feedbackBox, feedback.tipo === "sucesso" ? styles.feedbackSucesso : styles.feedbackErro]}>
          <Feather
            name={feedback.tipo === "sucesso" ? "check-circle" : "alert-circle"}
            size={18}
            color={feedback.tipo === "sucesso" ? "#047857" : "#B91C1C"}
          />
          <Text style={feedback.tipo === "sucesso" ? styles.feedbackTextoSucesso : styles.feedbackTextoErro}>
            {feedback.texto}
          </Text>
        </View>
      )}

      <View style={styles.cardColuna}>
        <View style={styles.cardTitleContainer}>
          <Feather name="users" size={20} color="#10B981" />
          <Text style={styles.cardTitle}>Tipo de Cálculo</Text>
        </View>

        <Text style={styles.cardDescription}>
          Selecione o perfil do paciente para utilizar os parâmetros adequados
          no cálculo.
        </Text>

        <View style={styles.typeContainer}>
          {tipos.map((tipo) => {
            const selecionado = tipoSelecionado === tipo;

            return (
              <Pressable
                key={tipo}
                onPress={() => setTipoSelecionado(tipo)}
                style={[
                  styles.typeButton,
                  selecionado && styles.typeButtonSelected,
                ]}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    selecionado && styles.typeButtonTextSelected,
                  ]}
                >
                  {tipo}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.topCards}>
        <View style={styles.card}>
          <View style={styles.cardTitleContainer}>
            <Feather name="file-text" size={20} color="#10B981" />
            <Text style={styles.cardTitle}>Informações do Registro</Text>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Descrição</Text>

            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Ex: 2º cálculo de gastos energéticos"
              placeholderTextColor="#9CA3AF"
              multiline
              textAlignVertical="top"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Data</Text>

            <View style={styles.iconInput}>
              <Feather name="calendar" size={18} color="#9CA3AF" />

              <TextInput
                style={styles.iconInputField}
                value={
                  dataCalculo
                    ? new Date(dataCalculo).toLocaleDateString("pt-BR")
                    : new Date().toLocaleDateString("pt-BR")
                }
                placeholder="Data do cálculo"
                placeholderTextColor="#9CA3AF"
                editable={false}
              />
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardTitleContainer}>
            <Feather name="activity" size={21} color="#10B981" />
            <Text style={styles.cardTitle}>Dados Antropométricos</Text>
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Altura</Text>

              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  value={altura}
                  placeholder="Ex: 1.56"
                  placeholderTextColor="#9CA3AF"
                  onChangeText={(t) => setAltura(t.replace(/[^0-9.,]/g, ""))}
                  keyboardType="decimal-pad"
                />

                <Text style={styles.suffix}>m</Text>
              </View>
            </View>

            <View style={styles.halfField}>
              <Text style={styles.label}>Peso Atual</Text>

              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  value={peso}
                  placeholder="Ex: 61.0"
                  placeholderTextColor="#9CA3AF"
                  onChangeText={(t) => setPeso(t.replace(/[^0-9.,]/g, ""))}
                  keyboardType="decimal-pad"
                />

                <Text style={styles.suffix}>kg</Text>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Idade</Text>
              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  value={idade}
                  placeholder="Ex: 34"
                  placeholderTextColor="#9CA3AF"
                  onChangeText={(t) => setIdade(t.replace(/[^0-9]/g, ""))}
                  keyboardType="numeric"
                />
                <Text style={styles.suffix}>anos</Text>
              </View>
            </View>
            <View style={styles.halfField}>
              <Text style={styles.label}>Sexo</Text>
              <View style={styles.sexoContainer}>
                {([["F", "Feminino"], ["M", "Masculino"]] as const).map(([valor, rotulo]) => (
                  <Pressable
                    key={valor}
                    onPress={() => setSexo(valor)}
                    style={[styles.typeButton, styles.sexoButton, sexo === valor && styles.typeButtonSelected]}
                  >
                    <Text style={[styles.typeButtonText, sexo === valor && styles.typeButtonTextSelected]}>
                      {rotulo}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
          <View style={styles.infoBox}>
            <Feather name="info" size={17} color="#059669" />

            <Text style={styles.infoText}>
              {semRegistro
                ? "Paciente sem cálculo anterior: preencha os dados para calcular."
                : "Dados do último cálculo salvo. Edite para recalcular."}
            </Text>
          </View>
          <Pressable
            style={[styles.addButton, { marginTop: 16, alignSelf: "flex-end" }]}
            onPress={salvarMedicao}
            disabled={salvandoMedicao}
          >
            {salvandoMedicao ? (
              <ActivityIndicator size="small" color="#059669" />
            ) : (
              <Feather  size={16} color="#059669" />
            )}
            <Text style={styles.addButtonText}>
              {salvandoMedicao ? "Salvando..." : "Salvar medição"}
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.cardColuna}>
        <View style={styles.cardTitleContainer}>
          <Feather name="zap" size={20} color="#10B981" />
          <Text style={styles.cardTitle}>Cálculo de Gastos Energéticos</Text>
        </View>

        <View style={styles.calculationFields}>
          <View style={styles.selectField}>
            <Text style={styles.label}>Protocolo</Text>

            <Select
              options={protocolos}
              value={protocolos.find((item) => item.value === metodo) ?? null}
              onChange={(opcao) => opcao && setMetodo(opcao.value)}
              placeholder="Protocolo"
              styles={selectStyles}
              isSearchable={false}
            />
          </View>

          <View style={styles.selectField}>
            <Text style={styles.label}>Nível de Atividade</Text>

            <Select
              options={niveisAtividade}
              value={niveisAtividade.find((item) => item.value === nivel) ?? null}
              onChange={(opcao) => opcao && setNivel(opcao.value)}
              placeholder="Nível de atividade"
              styles={selectStyles}
              isSearchable={false}
            />
          </View>
        </View>
      </View>

      <View style={styles.cardColuna}>
        <View style={styles.activityHeader}>
          <View style={styles.cardTitleContainer}>
            <Feather name="heart" size={20} color="#10B981" />
            <Text style={styles.cardTitle}>Atividades Físicas</Text>
          </View>

          <Pressable style={styles.addButton}>
            <Feather name="plus" size={18} color="#059669" />
            <Text style={styles.addButtonText}>Adicionar Atividade</Text>
          </Pressable>
        </View>

        <View style={styles.emptyActivity}>
          <View style={styles.emptyActivityIcon}>
            <Feather name="activity" size={22} color="#9CA3AF" />
          </View>

          <View style={styles.emptyActivityContent}>
            <Text style={styles.emptyActivityTitle}>
              Nenhuma atividade física adicionada
            </Text>

            <Text style={styles.emptyActivityDescription}>
              Adicione exercícios realizados pelo paciente para complementar o
              cálculo energético.
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        style={styles.checkboxContainer}
        onPress={() => setIncluirInjuria((anterior) => !anterior)}
      >
        <View
          style={[
            styles.checkbox,
            incluirInjuria && styles.checkboxSelected,
          ]}
        >
          {incluirInjuria && (
            <Feather name="check" size={14} color="#FFFFFF" />
          )}
        </View>

        <View>
          <Text style={styles.checkboxLabel}>Incluir fator de injúria</Text>

          <Text style={styles.checkboxDescription}>
            Considere condições clínicas que aumentam a demanda energética.
          </Text>
        </View>
      </Pressable>

      <View style={styles.resultCard}>
        <View style={styles.resultHeader}>
          <View style={styles.cardTitleContainer}>
            <Feather name="bar-chart-2" size={20} color="#10B981" />
            <Text style={styles.cardTitle}>Resultado</Text>
          </View>
        </View>

        <View style={styles.resultEmpty}>
          <View style={styles.resultIcon}>
            <Feather name="bar-chart-2" size={25} color="#10B981" />
          </View>

          <View>
            {get !== null && tmb !== null ? (
              <>
                <Text style={styles.resultEmptyTitle}>
                  Gasto energético total: {fmt(get)} kcal por dia
                </Text>

                <Text style={styles.resultEmptyDescription}>
                  Taxa metabólica basal de {fmt(tmb)} kcal × fator de atividade {fator.toLocaleString("pt-BR")}
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.resultEmptyTitle}>
                  Preencha os dados para ver o resultado
                </Text>

                <Text style={styles.resultEmptyDescription}>
                  O resultado da estimativa energética será exibido aqui.
                </Text>
              </>
            )}
          </View>
        </View>
      </View>

      {problema ? <Text style={styles.fieldHint}>{problema}</Text> : null}
      <View style={styles.actions}>
        {!uuidRecebido && (
          <Pressable style={styles.cancelButton} onPress={() => router.back()}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </Pressable>
        )}
        <Pressable
          style={[styles.calculateButton, !podeSalvar && styles.calculateButtonDisabled]}
          onPress={salvar}
          disabled={!podeSalvar}
        >
          {salvando ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Feather name="save" size={18} color="#FFFFFF" />
          )}
          <Text style={styles.calculateButtonText}>
            {salvando ? "Salvando..." : "Salvar gasto energético"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}