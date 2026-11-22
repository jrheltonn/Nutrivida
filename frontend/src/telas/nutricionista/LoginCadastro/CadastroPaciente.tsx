import React, { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View, } from "react-native";
import { Feather } from "@expo/vector-icons";
import Select from "react-select";
import { API_URL } from "@/config/api";
import { obterToken } from "@/services/autenticacao";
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

const META_API: Record<string, string> = {
  "emagrecimento-definicao": "EMAGRECIMENTO_DEFINICAO",
  "ganho-massa": "GANHO_MASSA_MUSCULAR",
  manutencao: "MANUTENCAO_PESO",
  reeducacao: "REEDUCACAO_ALIMENTAR",
};

const RESTRICAO_API: Record<string, string> = {
  "Intolerância à Lactose": "INTOLERANCIA_LACTOSE",
  "Alergia a Glúten (Celíaco)": "INTOLERANCIA_GLUTEN",
  "Diabético": "DIABETES",
  "Hipertenso": "HIPERTENSAO",
  "Alergia a Amendoim": "ALERGIA_AMENDOIM",
  "Alergia a Frutos do Mar": "ALERGIA_FRUTOS_MAR",
};

const PREFERENCIA_API: Record<string, string> = {
  "Vegano": "VEGANO",
  "Vegetariano": "VEGETARIANO",
  "Low Carb": "LOW_CARB",
  "Sem Açúcar": "SEM_ACUCAR",
};

const paraNumero = (valor: string): number => Number(valor.trim().replace(",", "."));

const dataValida = (texto: string): boolean => {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto);
  if (!partes) return false;
  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);
  const data = new Date(ano, mes - 1, dia);
  return ( data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia );
};

export default function CadastroPaciente() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [meta, setMeta] = useState<string>(metas[0].value);
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [cintura, setCintura] = useState("");
  const [quadril, setQuadril] = useState("");
  const [gordura, setGordura] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [restricoesSelecionadas, setRestricoesSelecionadas] = useState<string[]>([]);
  const [preferenciasSelecionadas, setPreferenciasSelecionadas] = useState<string[]>([]);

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

  const limparFormulario = () => {
    setNome("");
    setEmail("");
    setNascimento("");
    setMeta(metas[0].value);
    setPeso("");
    setAltura("");
    setCintura("");
    setQuadril("");
    setGordura("");
    setRestricoesSelecionadas([]);
    setPreferenciasSelecionadas([]);
  };

  const handleCadastrar = async () => {
    if (enviando) return;

    if (
      !nome.trim() || !email.trim() || !nascimento.trim() || !peso.trim() || !altura.trim() || !cintura.trim() ||
      !quadril.trim() || !gordura.trim()
    ) {
      window.alert("Preencha todos os campos obrigatórios.");
      return;
    }

    if (!dataValida(nascimento)) {
      window.alert("Data de nascimento inválida. Use DD/MM/AAAA.");
      return;
    }

    const valores = [peso, altura, cintura, quadril, gordura].map(paraNumero);
    if (valores.some((v) => Number.isNaN(v) || v <= 0)) {
      window.alert("Peso, altura, medidas e gordura devem ser números maiores que zero.");
      return;
    }
    const [pesoNum, alturaNum, cinturaNum, quadrilNum, gorduraNum] = valores;
    const dataFormatada = nascimento.split("/").reverse().join("-");
    setEnviando(true);
    try {
      const token = await obterToken();

      const resp = await fetch(`${API_URL}/auth/signup/paciente`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          senha: "Senha@123",
          data_nascimento: dataFormatada,
          meta: META_API[meta],
          peso_kg: pesoNum,
          altura_cm: alturaNum,
          cintura_cm: cinturaNum,
          quadril_cm: quadrilNum,
          gordura_percentual: gorduraNum,
          restricoes: restricoesSelecionadas.map((r) => RESTRICAO_API[r]),
          preferencias: preferenciasSelecionadas.map((p) => PREFERENCIA_API[p]),
        }),
      });

      const corpo = await resp.json().catch(() => null);

      if (!resp.ok) {
        const mensagem = Array.isArray(corpo?.message)
          ? corpo.message.join("\n")
          : corpo?.message;
        throw new Error(mensagem ?? "Falha ao cadastrar paciente");
      }
      
      const senhaInfo = corpo?.senha_provisoria 
      ? `\nSenha provisoria: ${corpo.senha_provisoria}`
      : "";

      window.alert(`${corpo?.message ?? "Paciente cadastrado com sucesso!"}${senhaInfo}`);
      limparFormulario();
    } catch (e) {
      window.alert(
        e instanceof TypeError
          ? "Não foi possível conectar ao servidor."
          : e instanceof Error
            ? e.message
            : "Erro ao cadastrar",
      );
    } finally {
      setEnviando(false);
    }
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
              value={nome}
              onChangeText={setNome}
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
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <Text style={styles.label}>Data de Nascimento</Text>

              <TextInput
                style={styles.input}
                placeholder="Ex: 11/05/2006"
                placeholderTextColor="#9CA3AF"
                value={nascimento}
                onChangeText={setNascimento}
              />
            </View>

            <View style={styles.halfField}>
              <Text style={styles.label}>Meta Principal</Text>

              <Select
                options={metas}
                defaultValue={metas[0]}
                onChange={(opcao) => setMeta(opcao?.value ?? metas[0].value)}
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
                  value={peso}
                  onChangeText={setPeso}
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
                  value={altura}
                  onChangeText={setAltura}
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
                  value={cintura}
                  onChangeText={setCintura}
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
                  value={quadril}
                  onChangeText={setQuadril}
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
                value={gordura}
                onChangeText={setGordura}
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

        <Pressable
          style={styles.submitButton}
          onPress={handleCadastrar}
          disabled={enviando}
        >
          <Feather name="send" size={19} color="#FFFFFF" />

          <Text style={styles.submitButtonText}>
            {enviando ? "Cadastrando..." : "Cadastrar e Enviar Link de Acesso"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}