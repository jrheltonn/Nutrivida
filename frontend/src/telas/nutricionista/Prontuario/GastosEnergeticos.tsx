import React, { useState } from "react";
import { Alert, Pressable, ScrollView, Text, TextInput, View, } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import Select from "react-select";

import { styles, selectStyles } from "./GastosEnergeticos.styles";
import { calcularGastoEnergetico, salvarGastoEnergetico, GastoEnergetico, } from "../../../services/gastosEnergeticos";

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

export default function GastosEnergeticos() {
  const { uuidPaciente } =
    useLocalSearchParams<{ uuidPaciente?: string }>();

  const [tipoSelecionado, setTipoSelecionado] = useState("Adulto");
  const [incluirInjuria, setIncluirInjuria] = useState(false);
  const [resultado, setResultado] = useState<GastoEnergetico | null>(null);
  const [carregando, setCarregando] = useState(false);

  const handleCalcular = async () => {
    if (!uuidPaciente) {
      Alert.alert("Erro", "Paciente não identificado.");
      return;
    }

    try {
      setCarregando(true);
      const dados = await calcularGastoEnergetico(uuidPaciente);
      setResultado(dados);
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error ? error.message : "Erro ao calcular"
      );
    } finally {
      setCarregando(false);
    }
  };

  const handleSalvar = async () => {
    if (!resultado) {
      Alert.alert("Atenção", "Calcule os gastos energéticos primeiro.");
      return;
    }

    try {
      await salvarGastoEnergetico(resultado);
      Alert.alert("Sucesso", "Gasto energético salvo.");
    } catch (error) {
      Alert.alert(
        "Erro",
        error instanceof Error ? error.message : "Erro ao salvar"
      );
    }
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

        <Pressable style={styles.saveButton} onPress={handleSalvar}>
          <Feather name="save" size={18} color="#FFFFFF" />
          <Text style={styles.saveButtonText}>Salvar</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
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
                  resultado
                    ? new Date(resultado.data_calculo).toLocaleDateString("pt-BR")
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
                  value={
                    resultado
                      ? String(resultado.altura_cm / 100)
                      : ""
                  }
                  placeholder="Ex: 1.56"
                  placeholderTextColor="#9CA3AF"
                  editable={false}
                />

                <Text style={styles.suffix}>m</Text>
              </View>
            </View>

            <View style={styles.halfField}>
              <Text style={styles.label}>Peso Atual</Text>

              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  value={
                    resultado
                      ? String(resultado.peso_kg)
                      : ""
                  }
                  placeholder="Ex: 61.0"
                  placeholderTextColor="#9CA3AF"
                  editable={false}
                />

                <Text style={styles.suffix}>kg</Text>
              </View>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Feather name="info" size={17} color="#059669" />

            <Text style={styles.infoText}>
              Os dados são carregados a partir da ficha do paciente.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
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
                protocolos.find(
                  (item) => item.value === resultado?.metodo
                ) ?? null
              }
              placeholder="Protocolo"
              styles={selectStyles}
              isSearchable={false}
              isDisabled
            />
          </View>

          <View style={styles.selectField}>
            <Text style={styles.label}>Nível de Atividade</Text>

            <Select
              options={niveisAtividade}
              value={
                niveisAtividade.find(
                  (item) => item.value === resultado?.nivel_atividade
                ) ?? null
              }
              placeholder="Nível de atividade"
              styles={selectStyles}
              isSearchable={false}
              isDisabled
            />
          </View>
        </View>
      </View>

      <View style={styles.card}>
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
            {resultado ? (
              <>
                <Text style={styles.resultEmptyTitle}>
                  GET: {resultado.get_kcal.toFixed(2)} kcal
                </Text>

                <Text style={styles.resultEmptyDescription}>
                  TMB: {resultado.tmb_kcal.toFixed(2)} kcal
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.resultEmptyTitle}>
                  Preencha os dados para calcular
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
        <Pressable style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </Pressable>

        <Pressable
          style={styles.calculateButton}
          onPress={handleCalcular}
        >
          <Feather name="zap" size={18} color="#FFFFFF" />

          <Text style={styles.calculateButtonText}>
            {carregando
              ? "Calculando..."
              : "Calcular Gastos Energéticos"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}