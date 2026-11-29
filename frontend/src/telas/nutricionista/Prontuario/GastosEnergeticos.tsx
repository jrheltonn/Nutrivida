import  { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import Select from "react-select";

import { styles, selectStyles } from "./GastosEnergeticos.styles";
import {
  buscarUltimoGastoEnergetico,
  calcularGastoEnergetico,
  salvarGastoEnergetico,
  GastoEnergetico,
  DadosGastoEnergetico,
  MetodoCalculo,
  NivelAtividade,
} from "../../../services/gastosEnergeticos";
import { registrarMedicaoDoPaciente } from "@/services/paciente";

const protocolos: {
  value: MetodoCalculo;
  label: string;
}[] = [
    { value: "HarrisBenedict", label: "Harris & Benedict (Revisada)" },
    { value: "MifflinStJeor", label: "Mifflin-St Jeor" },
  ];

const niveisAtividade: {
  value: NivelAtividade;
  label: string;
}[] = [
    { value: "Sedentário", label: "Sedentário" },
    { value: "Leve", label: "Levemente ativo" },
    { value: "Moderado", label: "Moderadamente ativo" },
    { value: "Intenso", label: "Muito ativo" },
    { value: "Muito intenso", label: "Extremamente ativo" },
  ];
const tipos = ["Adulto", "Atleta", "Gestante"];
const sexos = [
  { value: "F", label: "Feminino" },
  { value: "M", label: "Masculino" },
] as const;

type Feedback = { tipo: "sucesso" | "erro"; texto: string } | null;

export default function GastosEnergeticos({
  uuidPaciente: uuidRecebido,
  onMedicaoSalva,
}: { uuidPaciente?: string; onMedicaoSalva?: () => void | Promise<void> } = {}) {
  const { uuidPaciente: uuidDaRota } = useLocalSearchParams<{
    uuidPaciente?: string;
  }>();
  const uuidPaciente = uuidRecebido ?? uuidDaRota;
  const router = useRouter();
  const [tipoSelecionado, setTipoSelecionado] = useState("Adulto");
  const [incluirInjuria, setIncluirInjuria] = useState(false);
  const [resultado, setResultado] = useState<GastoEnergetico | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [carregandoInicial, setCarregandoInicial] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [sexoSelecionado, setSexoSelecionado] = useState<"M" | "F" | null>(
    null,
  );
  const [idade, setIdade] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [descricao, setDescricao] = useState("");
  const [protocolo, setProtocolo] = useState<MetodoCalculo | null>(null);
  const [nivelAtividade, setNivelAtividade] = useState<NivelAtividade | null>(
    null,
  );
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [semRegistro, setSemRegistro] = useState(false);
  const [falhaCarga, setFalhaCarga] = useState(false);
  const ocupado = useRef(false);
  const versao = useRef(0);


  function paraNumero(valor: string): number | null {
    const texto = valor.trim().replace(",", ".");
    if (!texto) return null;
    const numero = Number(texto);
    return Number.isFinite(numero) ? numero : null;
  };

  useEffect(() => {
    const atual = ++versao.current;
    ocupado.current = false;
    setCarregando(false);
    setSalvando(false);
    setCarregandoInicial(true);
    setResultado(null);
    setFeedback(null);
    setFalhaCarga(false);
    setSemRegistro(false);
    setAltura("");
    setPeso("");
    setIdade("");
    setDescricao("");
    setSexoSelecionado(null);
    setProtocolo(null);
    setNivelAtividade(null);
    setTipoSelecionado("Adulto");
    setIncluirInjuria(false);
    async function carregar() {
      try {
        if (!uuidPaciente) throw new Error("Paciente não identificado.");
        const dados = await buscarUltimoGastoEnergetico(uuidPaciente);
        if (versao.current !== atual) return;
        if (!dados) {
          setSemRegistro(true);
          return;
        }
        setAltura(String(dados.altura_cm / 100).replace(".", ","));
        setPeso(String(dados.peso_kg).replace(".", ","));
        setIdade(String(dados.idade_anos));
        setSexoSelecionado(dados.sexo_calculo);
        setProtocolo(dados.metodo);
        setNivelAtividade(dados.nivel_atividade ?? null);
        setDescricao(dados.observacoes ?? "");
        setResultado(dados);
      } catch (error) {
        if (versao.current !== atual) return;
        setFalhaCarga(true);
        setFeedback({
          tipo: "erro",
          texto:
            error instanceof Error
              ? error.message
              : "Não foi possível carregar os dados.",
        });
      } finally {
        if (versao.current === atual) setCarregandoInicial(false);
      }
    }
    void carregar();
    return () => {
      versao.current++;
    };
  }, [uuidPaciente]);

  const invalidarResultado = () => {
    setResultado(null);
    setFeedback(null);
  };
  const handleCalcular = async () => {
    if (ocupado.current || carregandoInicial || falhaCarga) return;
    const avisar = (texto: string) => setFeedback({ tipo: "erro", texto });
    if (!uuidPaciente) return avisar("Paciente não identificado.");
    if (tipoSelecionado !== "Adulto" || incluirInjuria)
      return avisar("Essa modalidade de cálculo ainda não está disponível.");
    const pesoKg = Number(peso.replace(",", "."));
    const alturaMetros = Number(altura.replace(",", "."));
    const idadeAnos = Number(idade);
    if (
      !Number.isFinite(pesoKg) ||
      pesoKg < 20 ||
      pesoKg > 400 ||
      !Number.isFinite(alturaMetros) ||
      alturaMetros < 0.5 ||
      alturaMetros > 2.5 ||
      !Number.isInteger(idadeAnos) ||
      idadeAnos < 18 ||
      idadeAnos > 120 ||
      !sexoSelecionado ||
      !protocolo ||
      !nivelAtividade
    ) {
      return avisar(
        "Preencha os campos corretamente. O cálculo está disponível para adultos.",
      );
    }
    const dados: DadosGastoEnergetico = {
      peso_kg: pesoKg,
      altura_cm: Number((alturaMetros * 100).toFixed(2)),
      idade_anos: idadeAnos,
      sexo_calculo: sexoSelecionado,
      metodo: protocolo,
      nivel_atividade: nivelAtividade,
      observacoes: descricao.trim(),
    };
    const atual = versao.current;
    ocupado.current = true;
    setCarregando(true);
    invalidarResultado();
    try {
      const resposta = await calcularGastoEnergetico(uuidPaciente, dados);
      if (versao.current === atual) setResultado(resposta);
    } catch (error) {
      if (versao.current === atual)
        avisar(error instanceof Error ? error.message : "Erro ao calcular.");
    } finally {
      if (versao.current === atual) {
        ocupado.current = false;
        setCarregando(false);
      }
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
      await onMedicaoSalva?.();
    } catch (error) {
      setFeedback({
        tipo: "erro",
        texto: error instanceof Error ? error.message : "Não foi possível salvar a medição.",
      });
    } finally {
      setSalvandoMedicao(false);
    }
  };


  
    
    if (carregandoInicial)
      return (
        <View style={styles.loadingBox}>
          <ActivityIndicator color="#10B981" />
        </View>
      );
      const handleSalvar = async () => {
      if (
        !uuidPaciente ||
        !resultado ||
        resultado.uuid ||
        ocupado.current ||
        carregandoInicial ||
        falhaCarga
      )
        return;
      if (tipoSelecionado !== "Adulto" || incluirInjuria) return;
      const dados: DadosGastoEnergetico = {
        peso_kg: resultado.peso_kg,
        altura_cm: resultado.altura_cm,
        idade_anos: resultado.idade_anos,
        sexo_calculo: resultado.sexo_calculo,
        metodo: resultado.metodo,
        nivel_atividade: resultado.nivel_atividade,
        observacoes: descricao.trim(),
      };
      const atual = versao.current;
      ocupado.current = true;
      setSalvando(true);
      setFeedback(null);
      try {
        const salvo = await salvarGastoEnergetico(uuidPaciente, dados);
        if (versao.current !== atual) return;
        setResultado(salvo);
        setSemRegistro(false);
        setFeedback({
          tipo: "sucesso",
          texto: "Gasto energético salvo com sucesso.",
        });
      } catch (error) {
        if (versao.current === atual)
          setFeedback({
            tipo: "erro",
            texto: error instanceof Error ? error.message : "Erro ao salvar.",
          });
      } finally {
        if (versao.current === atual) {
          ocupado.current = false;
          setSalvando(false);
        }
      }
    };
    const handleCancelar = () => {
      if (!ocupado.current) router.back();
    };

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

          <Pressable
            style={[
              styles.saveButton,
              (!resultado ||
                resultado.uuid ||
                carregando ||
                salvando ||
                falhaCarga) && {
                opacity: 0.5,
              },
            ]}
            onPress={handleSalvar}
            disabled={
              !resultado ||
              !!resultado.uuid ||
              carregando ||
              salvando ||
              falhaCarga
            }
          >
            <Feather
              name={resultado?.uuid ? "check" : "save"}
              size={18}
              color="#FFFFFF"
            />

            <Text style={styles.saveButtonText}>
              {salvando ? "Salvando..." : resultado?.uuid ? "Salvo" : "Salvar"}
            </Text>
          </Pressable>
        </View>

        {feedback && (
          <View
            style={[
              styles.feedbackBox,
              feedback.tipo === "sucesso"
                ? styles.feedbackSucesso
                : styles.feedbackErro,
            ]}
          >
            <Feather
              name={feedback.tipo === "sucesso" ? "check-circle" : "alert-circle"}
              size={18}
              color={feedback.tipo === "sucesso" ? "#047857" : "#B91C1C"}
            />
            <Text
              style={
                feedback.tipo === "sucesso"
                  ? styles.feedbackTextoSucesso
                  : styles.feedbackTextoErro
              }
            >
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
                  onPress={() => {
                    setTipoSelecionado(tipo);
                    invalidarResultado();
                  }}
                  disabled={carregando || salvando}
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
                value={descricao}
                onChangeText={(valor) => {
                  setDescricao(valor);
                  invalidarResultado();
                }}
                placeholder="Ex: 2º cálculo de gastos energéticos"
                placeholderTextColor="#9CA3AF"
                multiline
                textAlignVertical="top"
                editable={!carregando && !salvando}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Data</Text>

              <View style={styles.iconInput}>
                <Feather name="calendar" size={18} color="#9CA3AF" />

                <TextInput
                  style={styles.iconInputField}
                  value={
                    resultado
                      ? new Date(resultado.data_calculo).toLocaleDateString(
                        "pt-BR",
                      )
                      : ""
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
                    onChangeText={(valor) => {
                      setAltura(valor.replace(/[^0-9.,]/g, ""));
                      invalidarResultado();
                    }}
                    placeholder="Ex: 1.56"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="decimal-pad"
                    editable={!carregando && !salvando}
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
                    onChangeText={(valor) => {
                      setPeso(valor.replace(/[^0-9.,]/g, ""));
                      invalidarResultado();
                    }}
                    placeholder="Ex: 61.0"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="decimal-pad"
                    editable={!carregando && !salvando}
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
                    onChangeText={(valor) => {
                      setIdade(valor.replace(/[^0-9]/g, ""));
                      invalidarResultado();
                    }}
                    placeholder="Ex: 45"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="number-pad"
                    maxLength={3}
                    editable={!carregando && !salvando}
                  />

                  <Text style={styles.suffix}>anos</Text>
                </View>
              </View>

              <View style={styles.halfField}>
                <Text style={styles.label}>Sexo para cálculo</Text>

                <View style={styles.sexoContainer}>
                  {sexos.map((sexo) => {
                    const selecionado = sexoSelecionado === sexo.value;

                    return (
                      <Pressable
                        key={sexo.value}
                        onPress={() => {
                          setSexoSelecionado(sexo.value);
                          invalidarResultado();
                        }}
                        disabled={carregando || salvando}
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
                          {sexo.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            </View>
            <View style={styles.infoBox}>
              <Feather name="info" size={17} color="#059669" />

              <Text style={styles.infoText}>
                {falhaCarga
                  ? "Não foi possível carregar o registro. Reabra a tela."
                  : semRegistro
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
                <Feather size={16} color="#059669" />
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
                value={
                  protocolos.find((item) => item.value === protocolo) ?? null
                }
                onChange={(opcao) => {
                  setProtocolo(opcao?.value ?? null);
                  invalidarResultado();
                }}
                placeholder="Protocolo"
                styles={selectStyles}
                isSearchable={false}
                isDisabled={carregando || salvando}
                menuPortalTarget={
                  typeof document !== "undefined" ? document.body : undefined
                }
                menuPosition="fixed"
              />
            </View>

            <View style={styles.selectField}>
              <Text style={styles.label}>Nível de Atividade</Text>

              <Select
                options={niveisAtividade}
                value={
                  niveisAtividade.find((item) => item.value === nivelAtividade) ??
                  null
                }
                onChange={(opcao) => {
                  setNivelAtividade(opcao?.value ?? null);
                  invalidarResultado();
                }}
                placeholder="Nível de atividade"
                styles={selectStyles}
                isSearchable={false}
                isDisabled={carregando || salvando}
                menuPortalTarget={
                  typeof document !== "undefined" ? document.body : undefined
                }
                menuPosition="fixed"
              />
            </View>
          </View>
        </View>

        <Pressable
          style={styles.checkboxContainer}
          onPress={() => {
            setIncluirInjuria((anterior) => !anterior);
            invalidarResultado();
          }}
          disabled={carregando || salvando}
        >
          <View
            style={[styles.checkbox, incluirInjuria && styles.checkboxSelected]}
          >
            {incluirInjuria && <Feather name="check" size={14} color="#FFFFFF" />}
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
              {resultado ? (
                <>
                  <Text style={styles.resultEmptyTitle}>
                    Gasto energético total:{" "}
                    {Number(resultado.get_kcal).toFixed(2)} kcal por dia
                  </Text>

                  <Text style={styles.resultEmptyDescription}>
                    Taxa metabólica basal de{" "}
                    {Number(resultado.tmb_kcal).toFixed(2)} kcal × fator de
                    atividade{" "}
                    {Number(resultado.fator_atividade).toLocaleString("pt-BR")}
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

        <View style={styles.actions}>
          {!uuidRecebido && (
            <Pressable
              style={[
                styles.cancelButton,
                (carregando || salvando) && {
                  opacity: 0.5,
                },
              ]}
              onPress={handleCancelar}
              disabled={carregando || salvando}
            >
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </Pressable>
          )}

          <Pressable
            style={[
              styles.calculateButton,
              (carregando || salvando || falhaCarga) && {
                opacity: 0.5,
              },
            ]}
            onPress={handleCalcular}
            disabled={carregando || salvando || falhaCarga}
          >
            {carregando ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Feather name="zap" size={18} color="#FFFFFF" />
            )}
            <Text style={styles.calculateButtonText}>
              {carregando ? "Calculando..." : "Calcular Gastos Energéticos"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

