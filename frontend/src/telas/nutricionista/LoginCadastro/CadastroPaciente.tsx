import React, { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View, } from "react-native";
import { Feather } from "@expo/vector-icons";
import Select from "react-select";

import { styles, selectStyles } from "./CadastroPaciente.styles";

const restricoes = [
  "Intolerância à Lactose",
  "Alergia a Glúten (Celíaco)",
  "Diabético",
  "Hipertenso",
  "Alergia a Amendoim",
  "Alergia a Frutos do Mar",
];

const preferencias = [
  "Vegano",
  "Vegetariano",
  "Low Carb",
  "Sem Açúcar",
];

const metas = [
  {
    value: "emagrecimento-definicao",
    label: "Emagrecimento & Definição",
  },
  {
    value: "ganho-massa",
    label: "Ganho de Massa Muscular",
  },
  {
    value: "manutencao",
    label: "Manutenção de Peso",
  },
  {
    value: "reeducacao",
    label: "Reeducação Alimentar",
  },
];

export default function CadastroPaciente() {
  const [restricoesSelecionadas, setRestricoesSelecionadas] = useState([
    "Intolerância à Lactose",
    "Alergia a Glúten (Celíaco)",
  ]);

  const [preferenciasSelecionadas, setPreferenciasSelecionadas] = useState([
    "Sem Açúcar",
  ]);

  const alternarRestricao = (restricao: string) => {
    setRestricoesSelecionadas((anteriores) =>
      anteriores.includes(restricao)
        ? anteriores.filter((item) => item !== restricao)
        : [...anteriores, restricao]
    );
  };

  const alternarPreferencia = (preferencia: string) => {
    setPreferenciasSelecionadas((anteriores) =>
      anteriores.includes(preferencia)
        ? anteriores.filter((item) => item !== preferencia)
        : [...anteriores, preferencia]
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Cadastrar Novo Paciente</Text>

        <Text style={styles.subtitle}>
          Preencha os dados clínicos para gerar a ficha inicial do paciente.
        </Text>
      </View>

      <View style={styles.topCards}>
        <View style={styles.card}>
          <View style={styles.cardTitleContainer}>
            <Feather name="user" size={20} color="#10B981" />

            <Text style={styles.cardTitle}>Informações Básicas</Text>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Nome Completo</Text>

            <TextInput
              style={styles.input}
              placeholder="Ex: João Silva de Souza"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>E-mail</Text>

            <TextInput
              style={styles.input}
              placeholder="Ex: joao.silva@email.com"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Data de Nascimento</Text>

              <TextInput
                style={styles.input}
                placeholder="Ex: 11/05/2006"
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <View style={styles.halfField}>
              <Text style={styles.label}>Meta Principal</Text>

              <Select
                options={metas}
                defaultValue={metas[0]}
                styles={selectStyles}
                isSearchable={false}
                menuPortalTarget={
                  typeof document !== "undefined"
                    ? document.body
                    : undefined
                }
                menuPosition="fixed"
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
              <Text style={styles.label}>Peso Atual</Text>

              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  placeholder="Ex: 78.5"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="decimal-pad"
                />

                <Text style={styles.suffix}>kg</Text>
              </View>
            </View>

            <View style={styles.halfField}>
              <Text style={styles.label}>Altura</Text>

              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  placeholder="Ex: 175"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                />

                <Text style={styles.suffix}>cm</Text>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Circunferência Abdominal</Text>

              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  placeholder="Ex: 82"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="decimal-pad"
                />

                <Text style={styles.suffix}>cm</Text>
              </View>
            </View>

            <View style={styles.halfField}>
              <Text style={styles.label}>Circunferência do Quadril</Text>

              <View style={styles.inputWithSuffix}>
                <TextInput
                  style={styles.inputSuffixField}
                  placeholder="Ex: 96"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="decimal-pad"
                />

                <Text style={styles.suffix}>cm</Text>
              </View>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Percentual de Gordura Estimado</Text>

            <View style={styles.inputWithSuffix}>
              <TextInput
                style={styles.inputSuffixField}
                placeholder="Ex: 14.5"
                placeholderTextColor="#9CA3AF"
                keyboardType="decimal-pad"
              />

              <Text style={styles.suffix}>%</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomCards}>
        <View style={styles.preferenceCard}>
          <View style={styles.cardTitleContainer}>
            <Feather name="alert-circle" size={20} color="#10B981" />

            <Text style={styles.cardTitle}>Restrições Alimentares</Text>
          </View>

          <Text style={styles.cardDescription}>
            Selecione alergias, intolerâncias ou condições que devem ser
            consideradas na geração do cardápio:
          </Text>

          <View style={styles.chipsContainer}>
            {restricoes.map((restricao) => {
              const selecionada =
                restricoesSelecionadas.includes(restricao);

              return (
                <Pressable
                  key={restricao}
                  onPress={() => alternarRestricao(restricao)}
                  style={[
                    styles.chip,
                    selecionada && styles.chipSelected,
                  ]}
                >
                  {selecionada && (
                    <Feather
                      name="check"
                      size={15}
                      color="#059669"
                    />
                  )}

                  <Text
                    style={[
                      styles.chipText,
                      selecionada && styles.chipTextSelected,
                    ]}
                  >
                    {restricao}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.preferenceCard}>
          <View style={styles.cardTitleContainer}>
            <Feather name="sliders" size={20} color="#10B981" />

            <Text style={styles.cardTitle}>
              Preferências Alimentares
            </Text>
          </View>

          <Text style={styles.cardDescription}>
            Selecione preferências ou padrões alimentares que o paciente deseja
            seguir:
          </Text>

          <View style={styles.chipsContainer}>
            {preferencias.map((preferencia) => {
              const selecionada =
                preferenciasSelecionadas.includes(preferencia);

              return (
                <Pressable
                  key={preferencia}
                  onPress={() => alternarPreferencia(preferencia)}
                  style={[
                    styles.chip,
                    selecionada && styles.chipSelected,
                  ]}
                >
                  {selecionada && (
                    <Feather
                      name="check"
                      size={15}
                      color="#059669"
                    />
                  )}

                  <Text
                    style={[
                      styles.chipText,
                      selecionada && styles.chipTextSelected,
                    ]}
                  >
                    {preferencia}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </Pressable>

        <Pressable style={styles.submitButton}>
          <Feather name="send" size={19} color="#FFFFFF" />

          <Text style={styles.submitButtonText}>
            Cadastrar e Enviar Link de Acesso
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}