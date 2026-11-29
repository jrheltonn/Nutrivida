import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
import { atualizarSenhaPrimeiroAcesso } from "@/services/autenticacao";
import { styles } from "./PrimeiroAcesso.styles";

const SENHA_FORTE_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,50}$/;

export default function PrimeiroAcesso() {
  const { usuario, concluirPrimeiroAcesso } = useAuth();
  const scale = useRef(new Animated.Value(1)).current;

  const [emailDigitado, setEmailDigitado] = useState(usuario?.email ?? "");
  const [senhaDigitada, setSenhaDigitada] = useState("");
  const [senhaConfirmacao, setSenhaConfirmacao] = useState("");
  const [toggleText1, setToggleText1] = useState(true);
  const [toggleText2, setToggleText2] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  const icone1 = toggleText1 ? "eye-off-outline" : "eye-outline";
  const icone2 = toggleText2 ? "eye-off-outline" : "eye-outline";

  useEffect(() => {
    if (usuario?.email) {
      setEmailDigitado(usuario.email);
    }
  }, [usuario]);

  const handleSalvarSenha = async () => {
    if (enviando) return;

    if (
      usuario?.email &&
      emailDigitado.trim().toLowerCase() !== usuario.email.toLowerCase()
    ) {
      setErro("O e-mail informado não corresponde à conta autenticada.");
      return;
    }

    if (!senhaDigitada.trim() || !senhaConfirmacao.trim()) {
      setErro("Preencha a nova senha e a confirmação.");
      return;
    }

    if (senhaDigitada !== senhaConfirmacao) {
      setErro("As senhas não coincidem.");
      return;
    }

    if (!SENHA_FORTE_REGEX.test(senhaDigitada)) {
      setErro(
        "A senha deve ter entre 8 e 50 caracteres, incluindo letra maiúscula, minúscula, número e símbolo.",
      );
      return;
    }

    setErro("");
    setEnviando(true);

    try {
      await atualizarSenhaPrimeiroAcesso(senhaDigitada);
      concluirPrimeiroAcesso();
      router.replace("/paciente/home");
    } catch (e: unknown) {
      setErro(
        e instanceof TypeError
          ? "Não foi possível conectar ao servidor."
          : e instanceof Error
            ? e.message
            : "Não foi possível atualizar a senha.",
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
          <Text style={styles.title}>Primeiro acesso</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.description}>E-mail da conta</Text>

          <TextInput
            style={[styles.input, { backgroundColor: "#F3F4F6", color: "#6B7280" }]}
            placeholder="E-mail"
            placeholderTextColor="#B3B3B3"
            value={emailDigitado}
            onChangeText={setEmailDigitado}
            editable={false}
          />

          <Text style={[styles.description, { marginTop: 10 }]}>
            Crie uma senha
          </Text>

          <View style={styles.senhaContainer}>
            <TextInput
              style={[styles.input, { borderWidth: 0, paddingHorizontal: 5 }]}
              placeholder="Senha (Mín. 8 caracteres)"
              placeholderTextColor="#B3B3B3"
              secureTextEntry={toggleText1}
              value={senhaDigitada}
              onChangeText={setSenhaDigitada}
            />

            <Pressable
              style={styles.toggleTextContainer}
              onPress={() => setToggleText1(!toggleText1)}
            >
              <Ionicons name={icone1} size={20} color="#333333" />
            </Pressable>
          </View>

          <View style={styles.senhaContainer}>
            <TextInput
              style={[styles.input, { borderWidth: 0, paddingHorizontal: 5 }]}
              placeholder="Confirme a senha"
              placeholderTextColor="#B3B3B3"
              secureTextEntry={toggleText2}
              value={senhaConfirmacao}
              onChangeText={setSenhaConfirmacao}
            />

            <Pressable
              style={styles.toggleTextContainer}
              onPress={() => setToggleText2(!toggleText2)}
            >
              <Ionicons name={icone2} size={20} color="#333333" />
            </Pressable>
          </View>
        </View>

        {erro ? (
          <Text
            style={{
              color: "#DC2626",
              fontSize: 14,
              marginBottom: 12,
              textAlign: "center",
            }}
          >
            {erro}
          </Text>
        ) : null}

        <Pressable
          onPress={handleSalvarSenha}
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
                {enviando ? "Salvando..." : "Salvar senha"}
              </Text>
            </LinearGradient>
          </Animated.View>
        </Pressable>
      </ScrollView>
    </View>
  );
}