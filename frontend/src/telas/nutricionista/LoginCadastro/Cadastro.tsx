import React, { useRef } from "react";
import { Animated, Image, Pressable, Text, TextInput, View, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Select from "react-select";
import { styles, selectStyles } from "./Cadastro.styles";
import axios from "axios";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { API_URL } from "@/config/api";
import { router } from "expo-router";
//imports:
//npm install react-select

export default function Cadastro() {
  const [nomeDigitado, setNomeDigitado] = useState("");
  const [emailDigitado, setEmailDigitado] = useState("");
  const [senhaDigitada, setSenhaDigitada] = useState("");
  const [crnDigitado, setCrnDigitado] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const scale = useRef(new Animated.Value(1)).current;

  const fazerCadastroNutri = async () => {
    if(enviando) return;
    if(!nomeDigitado.trim() || !emailDigitado.trim() || !senhaDigitada.trim()){
      alert("Não pode deixar campos vazios");
      return;
    } 

    const crn = crnDigitado.trim().replace(/\s+/g, " ").toUpperCase();
    if (!/^CRN-(1[01]|[1-9])\s\d{4,6}[PS]?$/.test(crn)) {
      alert("Informe um CRN válido. Exemplo: CRN-2 12345.");
      return;
    }

    setEnviando(true)
    try {
      const dadosParaEnviar = {
        nome: nomeDigitado,
        email: emailDigitado,
        senha: senhaDigitada,
        crn: crn,
      };

      const response = await axios.post(`${API_URL}/auth/signup/nutricionista`, dadosParaEnviar);
      console.log('Cadastro realizado com sucesso:', response.data);
      alert("Nutricionista cadastrado com sucesso!");

    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Erro ao fazer cadastro:", error.response?.data);
        const rawMessage = error.response?.data?.message;
        const message = Array.isArray(rawMessage)
          ? rawMessage.join("\n")
          : rawMessage;
        alert(message ?? "Falha ao fazer cadastro.");
      } else {
        console.error("Erro desconhecido ao fazer cadastro:", error);
        alert("Falha desconhecida ao fazer cadastro.");
      }
    } finally{ setEnviando(false); }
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
              <TextInput
                style={styles.input}
                placeholder="CRN-2 12345"
                placeholderTextColor="#B3B3B3"
                value={crnDigitado}
                onChangeText={(valor) =>
                  setCrnDigitado(valor.toUpperCase())
                }
                autoCapitalize="characters"
                autoCorrect={false}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Senha</Text>
              <View style={styles.senhaContainer}>
                <TextInput
                  style={[styles.input, styles.senhaInput]}
                  placeholder="Crie sua senha"
                  placeholderTextColor="#B3B3B3"
                  secureTextEntry={!mostrarSenha}
                  value={senhaDigitada}
                  onChangeText={setSenhaDigitada}
                />
                <Pressable
                  onPress={() => setMostrarSenha((v) => !v)}
                  style={styles.olhoBotao}
                  accessibilityRole="button"
                  accessibilityLabel={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                >
                  <Ionicons
                    name={mostrarSenha ? "eye-off-outline" : "eye-outline"}
                    size={22}
                    color="#8C8C8C"
                  />
                </Pressable>
              </View>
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
              disabled={enviando}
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
                    {enviando ? "Criando conta..." : "Criar conta"}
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

      <Pressable
        style={styles.backToLogin}
        onPress={() => router.replace("/nutricionista/LoginWeb")}
        accessibilityRole="button"
        accessibilityLabel="Voltar para a tela de login"
      >
        <Ionicons name="arrow-back-outline" size={18} color="#ffffff" />
        <Text style={styles.backToLoginText}>Voltar para login</Text>
      </Pressable>
    </View>
  );
}