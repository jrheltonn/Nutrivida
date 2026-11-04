import React, { useRef } from "react";
import { Animated, Image, Pressable, Text, TextInput, View, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Select from "react-select";
import { styles, selectStyles } from "./Cadastro.styles";
import axios from "axios";
import { useState } from "react";
import { API_URL } from "@/config/api";
//imports:
//npm install react-select

export default function Cadastro() {
  const [nomeDigitado, setNomeDigitado] = useState("");
  const [emailDigitado, setEmailDigitado] = useState("");
  const [senhaDigitada, setSenhaDigitada] = useState("");
  const [crnSelecionado, setCrnSelecionado] = useState("");
  const [numeroInscricaoDigitado, setNumeroInscricaoDigitado] = useState("");

  const scale = useRef(new Animated.Value(1)).current;

  const options = [
    { value: "CRN-1", label: "CRN 1" },
    { value: "CRN-2", label: "CRN 2" },
    { value: "CRN-3", label: "CRN 3" },
  ];

  const fazerCadastroNutri = async () => {
    try {
      const dadosParaEnviar = {
        nome: nomeDigitado,
        email: emailDigitado,
        senha: senhaDigitada,
        crn: `${crnSelecionado} ${numeroInscricaoDigitado}`.trim(),
      };

      const response = await axios.post(`${API_URL}/auth/signup/nutricionista`, dadosParaEnviar);
      console.log('Cadastro realizado com sucesso:', response.data);
      alert("Nutricionista cadastrado com sucesso!");

    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Erro ao fazer cadastro:", error.response?.data);
        const message = error.response?.data?.message;
        alert(message ?? "Falha ao fazer cadastro.");
      } else {
        console.error("Erro desconhecido ao fazer cadastro:", error);
        alert("Falha desconhecida ao fazer cadastro.");
      }
    }
  };

  return (
    <View style={styles.screen}>

      <View style={styles.formSide}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Registre-se</Text>

          <View style={styles.field}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>E-mail</Text>

              <TextInput
                style={styles.input}
                placeholder="Informe seu e-mail"
                placeholderTextColor="#B3B3B3"
                value={emailDigitado}
                onChangeText={setEmailDigitado}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Nome</Text>

              <TextInput
                style={styles.input}
                placeholder="Informe seu nome completo"
                placeholderTextColor="#B3B3B3"
                value={nomeDigitado}
                onChangeText={setNomeDigitado}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>CRN</Text>

              <Select
                options={options}
                placeholder="Selecione ou pesquise..."
                isSearchable
                styles={selectStyles}
                menuPosition="fixed"
                menuPortalTarget={
                  typeof document !== "undefined"
                    ? document.body
                    : null
                }
                onChange={(option) => setCrnSelecionado(option?.value || "")}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>
                NÃƒÆ’Ã‚Âºmero de inscriÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o profissional
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Informe seu nÃƒÆ’Ã‚Âºmero de inscriÃƒÆ’Ã‚Â§ÃƒÆ’Ã‚Â£o"
                placeholderTextColor="#B3B3B3"
                value={numeroInscricaoDigitado}
                onChangeText={setNumeroInscricaoDigitado}
                
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Senha</Text>

              <TextInput
                style={styles.input}
                placeholder="Crie sua senha"
                placeholderTextColor="#B3B3B3"
                secureTextEntry
                value={senhaDigitada}
                onChangeText={setSenhaDigitada}
              />
            </View>

            <Pressable
              onPress={fazerCadastroNutri}
              onPressIn={() =>
                Animated.spring(scale, {
                  toValue: 0.98,
                  useNativeDriver: true,
                }).start()
              }
              onPressOut={() =>
                Animated.spring(scale, {
                  toValue: 1,
                  useNativeDriver: true,
                }).start()
              }
            >
              <Animated.View
                style={{
                  transform: [{ scale }],
                }}
              >
                <LinearGradient
                  colors={["#10B981", "#059669"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>
                    Criar conta
                  </Text>
                </LinearGradient>
              </Animated.View>
            </Pressable>
          </View>
        </View>
      </View>

      <View style={styles.imageSide}>
        <Image
          source={require("../../../../assets/images/login-top.jpg")}
          style={styles.image}
        />
      </View>
    </View>
  );
}