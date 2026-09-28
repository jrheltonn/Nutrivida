import React, { useRef, useState } from "react";
import { Animated, Image, Pressable, Text, TextInput, View, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./LoginWeb.styles";
import { router } from "expo-router";

export default function LoginWeb() {
  const loginScale = useRef(new Animated.Value(1)).current;
  const registerScale = useRef(new Animated.Value(1)).current;

  // Estados para guardar os dados digitados
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  // Função que conecta com o backend e faz a navegação
  const fazerLogin = async () => {
    if (!email || !senha) {
      Alert.alert("Aviso", "Preencha todos os campos!");
      return;
    }

    // PLANO B:  caso o backend falhe
    if (email === 'admin' && senha === 'admin') {
      router.replace('/nutricionista/layoutbase' as any);
      return;
    }

    try {
      // Chamada real ao backend
      const resposta = await fetch('http://localhost:3000/usuarios/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha })
      });

      const dados = await resposta.json();

      if (resposta.ok) {
        
        router.replace('/nutricionista/layoutbase' as any);
      } else {
        
        Alert.alert("Erro", dados.message || "Email ou senha inválidos.");
      }
    } catch (erro) {
      console.error(erro);
      Alert.alert("Erro", "Não foi possível conectar ao servidor.");
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.imageSide}>
        <Image
          source={require("../../../assets/images/login-top.jpg")}
          style={styles.image}
        />
      </View>

      <View style={styles.formSide}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>NutriVida</Text>

          <View style={styles.loginGroup}>
            <View style={styles.field}>
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>E-mail</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Informe seu e-mail"
                  placeholderTextColor="#B3B3B3"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>Senha</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Informe sua senha"
                  placeholderTextColor="#B3B3B3"
                  secureTextEntry
                  value={senha}
                  onChangeText={setSenha}
                />
              </View>
            </View>

            <Pressable style={styles.forgotLink} onPress={() => {}}>
              <Text style={styles.forgotText}>Esqueceu a senha?</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={fazerLogin}
            onPressIn={() =>
              Animated.spring(loginScale, {
                toValue: 0.98,
                useNativeDriver: true,
              }).start()
            }
            onPressOut={() =>
              Animated.spring(loginScale, {
                toValue: 1,
                useNativeDriver: true,
              }).start()
            }
          >
            <Animated.View style={{ transform: [{ scale: loginScale }] }}>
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

          <Pressable
            style={styles.registerButton}
            onPress={() => router.push("/nutricionista/Cadastro")}
            onPressIn={() =>
              Animated.spring(registerScale, {
                toValue: 0.98,
                useNativeDriver: true,
              }).start()
            }
            onPressOut={() =>
              Animated.spring(registerScale, {
                toValue: 1,
                useNativeDriver: true,
              }).start()
            }
          >
            <Animated.View style={{ transform: [{ scale: registerScale }] }}>
              <LinearGradient
                colors={["#10B981", "#059669"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.outlineButton}
              >
                <View style={styles.outlineInner}>
                  <Text style={styles.gradientText}>Cadastrar como nutricionista</Text>
                </View>
              </LinearGradient>
            </Animated.View>
          </Pressable>
        </View>

        <View style={styles.footerLinks}>
          <Pressable onPress={() => {}}><Text style={styles.footerText}>Sobre</Text></Pressable>
          <Pressable onPress={() => {}}><Text style={styles.footerText}>Ajuda</Text></Pressable>
          <Pressable onPress={() => {}}><Text style={styles.footerText}>Privacidade</Text></Pressable>
          <Pressable onPress={() => {}}><Text style={styles.footerText}>Termos</Text></Pressable>
        </View>
      </View>
    </View>
  );
}