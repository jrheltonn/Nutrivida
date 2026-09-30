import React, { useRef, useState } from "react";
import { Animated, Image, Pressable, ScrollView, Text, TextInput, View, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./EsqueceuSenha.styles";

//imports usados:
//npx expo install expo-checkbox
//npx expo install expo-linear-gradient

export default function EsqueceuSenha() {
  const [remember, setRemember] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;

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
          <Text style={styles.title}>Recupere seu acesso</Text>
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#B3B3B3"
          />

          <TextInput
            style={styles.input}
            placeholder="Senha (Mín. 8 caracteres)"
            placeholderTextColor="#B3B3B3"
            secureTextEntry
          />

          <TextInput
            style={styles.input}
            placeholder="Confirme a senha"
            placeholderTextColor="#B3B3B3"
            secureTextEntry
          />
        </View>

        <Pressable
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
              <Text style={styles.buttonText}>Salvar senha</Text>
            </LinearGradient>
          </Animated.View>
        </Pressable>
      </ScrollView>
    </View>
  );
}