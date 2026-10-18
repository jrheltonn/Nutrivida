import React, { useState } from "react";
import { Alert, Animated, Image, Pressable, ScrollView, Text, TextInput, View, } from "react-native";
import Checkbox from "expo-checkbox";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./LoginMobile.styles";
import { router } from "expo-router";
import { login } from "@/services/autenticacao";

//imports usados:
//npx expo install expo-checkbox
//npx expo install expo-linear-gradient

export default function LoginMobile() {
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [scale] = useState(() => new Animated.Value(1));

  const [erro, setErro] = useState("");

  const fazerLoginDeTeste = () => {
    if (email.trim().toLowerCase() === "admin" && senha === "admin") {
      router.replace("/paciente/diario");
      return;
    }

    Alert.alert("Acesso de teste", 'Use "admin" nos dois campos.');
  };


  const fazerLogin = async () => {

    if (email === 'admin' && senha === 'admin') {
      router.replace('/paciente/diario' as any);
      return;
    }

    try {
      // Chamada real ao backend
      const { acess_token } = await login({ email, senha });
            
      router.replace('/nutricionista/layoutbase' as any);
    
    } catch (e: any) {
      setErro(
        e instanceof TypeError
        ? "Não foi possível conectar ao servidor."
        : e.message
      )
    }

  };  



  return (
    <View style={styles.screen}>
      <Image
        source={require("../../../../assets/images/login-top.jpg")}
        style={styles.topImage}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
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

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#B3B3B3"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />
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
          onPress={fazerLoginDeTeste}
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