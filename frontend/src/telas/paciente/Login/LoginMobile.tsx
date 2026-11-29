import React, { useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import Checkbox from "expo-checkbox";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./LoginMobile.styles";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function LoginMobile() {
  const { login, erroAutenticacao } = useAuth();
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [scale] = useState(() => new Animated.Value(1));

  const fazerLogin = async () => {
    if (enviando) return;

    if (!email.trim() || !senha.trim()) {
      setErro("Preencha o e-mail e senha.");
      return;
    }

    setErro("");
    setEnviando(true);

    try {
      const resposta = await login({ email: email.trim(), senha });

      const perfil = Array.isArray(resposta.user.perfilPaciente)
        ? resposta.user.perfilPaciente[0]
        : resposta.user.perfilPaciente;

      if (perfil?.primeiro_acesso) {
        router.replace("/paciente/primeiroAcesso");
      } else {
        router.replace("/paciente/home");
      }
    } catch (e: unknown) {
      setErro(
        e instanceof TypeError
          ? "Não foi possível conectar ao servidor."
          : e instanceof Error
            ? e.message
            : "Falha ao realizar login.",
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <View style={styles.screen}>
      <Image
        source={require("../../../../assets/images/login-top.jpg")}
        style={styles.topImage}
      />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Image
          source={require("../../../../assets/images/logo-provisoria-login.png")}
          style={styles.logo}
        />

        <View style={styles.textContainer}>
          <Text style={styles.title}>Bem-vindo!</Text>

          <Text style={styles.subtitle}>
            Pronto para nutrir a sua melhor versão hoje?{"\n"}
            <Text style={styles.subtitleStrong}>
              Sua sequência diária aguarda por você.
            </Text>
          </Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#B3B3B3"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <View style={styles.senhaContainer}>
            <TextInput
              style={[styles.input, styles.senhaInput]}
              placeholder="Senha"
              placeholderTextColor="#B3B3B3"
              secureTextEntry={!mostrarSenha}
              value={senha}
              onChangeText={setSenha}
            />

            <Pressable
              onPress={() => setMostrarSenha((valorAtual) => !valorAtual)}
              style={styles.olhoBotao}
              accessibilityRole="button"
              accessibilityLabel={
                mostrarSenha ? "Ocultar senha" : "Mostrar senha"
              }
            >
              <Ionicons
                name={mostrarSenha ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#8C8C8C"
              />
            </Pressable>
          </View>
        </View>

        <View style={styles.optionsRow}>
          <View style={styles.rememberRow}>
            <Checkbox
              value={remember}
              onValueChange={setRemember}
              color={remember ? "#000000" : undefined}
              style={styles.checkbox}
            />

            <Text style={styles.rememberText}>Lembre-me</Text>
          </View>

          <Pressable onPress={() => router.push("/paciente/EsqueceuSenha")}>
            <Text style={styles.forgotText}>Esqueceu a senha?</Text>
          </Pressable>
        </View>

        {erro || erroAutenticacao ? (
          <Text
            accessibilityRole="alert"
            style={{
              color: "#DC2626",
              fontSize: 14,
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            {erro || erroAutenticacao}
          </Text>
        ) : null}

        <Pressable
          onPress={fazerLogin}
          disabled={enviando}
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
                {enviando ? "Entrando..." : "Entrar"}
              </Text>
            </LinearGradient>
          </Animated.View>
        </Pressable>
      </ScrollView>
    </View>
  );
}