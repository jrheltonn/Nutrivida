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

//imports usados:
//npx expo install expo-checkbox
//npx expo install expo-linear-gradient

export default function LoginMobile() {
  const { login } = useAuth();
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [scale] = useState(() => new Animated.Value(1));
  let primeiroAcesso = false;

  const [erro, setErro] = useState("");

  const fazerLogin = async () => {
    if (email === "admin" && senha === "admin") {
      router.replace("/paciente/home" as any);
      return;
    }

    // emulando o consumo do booleano de primeiro acesso que vai vir do backend
    if (email === "novo" && senha === "novo") {
      primeiroAcesso = true;
      if (primeiroAcesso == true) {
        router.replace("/paciente/primeiroAcesso");
      } else {
        router.replace("/paciente/home");
      }
      return;
    }

    try {
      await login({ email, senha });
      if (primeiroAcesso == true) {
        router.replace("/paciente/primeiroAcesso");
      } else {
        router.replace("/paciente/home");
      }
    } catch (e: any) {
      setErro(
        e instanceof TypeError
          ? "Não foi possível conectar ao servidor."
          : e.message,
      );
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

        <Pressable
          onPress={fazerLogin}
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
              <Text style={styles.buttonText}>Entrar</Text>
            </LinearGradient>
          </Animated.View>
        </Pressable>
      </ScrollView>
    </View>
  );
}
