import React, { useState } from "react";
import { Animated, Image, Pressable, Text, TextInput, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./LoginWeb.styles";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function LoginWeb() {
  const { login, erroAutenticacao } = useAuth();
  const [loginScale] = useState(() => new Animated.Value(1));
  const [registerScale] = useState(() => new Animated.Value(1));

  // Estados para guardar os dados digitados
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [nome, setNome] = useState("");
  const [crn, setCrn] = useState("");
  const [numeroInscricao, setNumeroInscricao] = useState("");

  const [erro, setErro] = useState("");            

  const [enviando, setEnviando] = useState(false);

  // Função que conecta com o backend e faz a navegação
  const fazerLogin = async () => {
    if (enviando) return;

    const emailLimpo = email.trim();
    if (emailLimpo === "" || senha === "") {
      setErro(
        emailLimpo === "" && senha === ""
          ? "Preencha o e-mail e a senha."
          : emailLimpo === ""
            ? "Preencha o e-mail."
            : "Preencha a senha.",
      );
      return;
    }

    setErro("");
    setEnviando(true);

    try {
      await login({ email: emailLimpo, senha }, "nutricionista");
      router.replace('/nutricionista/layoutbase' as any);
    } catch (e: any) {
      setErro(
        e instanceof TypeError
          ? "Não foi possível conectar ao servidor."
          : e.message
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.imageSide}>
        <Image
          source={require("../../../../assets/images/login-top.jpg")}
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
                <View style={styles.senhaContainer}>
                  <TextInput
                    style={[styles.input, styles.senhaInput]}
                    placeholder="Informe sua senha"
                    placeholderTextColor="#B3B3B3"
                    secureTextEntry={!mostrarSenha}
                    value={senha}
                    onChangeText={setSenha}
                    returnKeyType="go"
                    onSubmitEditing={fazerLogin}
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
            </View>



            {(erro || erroAutenticacao) && (
              <Text style={styles.errorText} accessibilityRole="alert"> 
                {erro || erroAutenticacao}
              </Text> 
            )}   



            <Pressable style={styles.forgotLink} onPress={() => {}}>
              <Text style={styles.forgotText}>Esqueceu a senha?</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={fazerLogin}
            disabled={enviando}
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
            <Animated.View
              style={{
                transform: [{ scale: loginScale }],
                opacity: enviando ? 0.6 : 1,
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