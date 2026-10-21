import React, { useRef, useState } from "react";
import { Animated, Image, Pressable, ScrollView, Text, TextInput, View, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./PrimeiroAcesso.styles";
import Ionicons from "@expo/vector-icons/Ionicons";



export default function PrimeiroAcesso() {
  const scale = useRef(new Animated.Value(1)).current;
  const [emailDigitado, setEmailDigitado] = useState("");
  const [senhaDigitada, setSenhaDigitada] = useState("");
  const [senhaConfirmacao, setSenhaConfirmacao] = useState("");
  const [toggleText1, setToggleText1] = useState(true);
  const [toggleText2, setToggleText2] = useState(true);
  const icone1 = toggleText1 ? "eye-off-outline" : "eye-outline";
  const icone2 = toggleText2 ? "eye-off-outline" : "eye-outline";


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
          <Text style={styles.title}>Primeiro acesso</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.description}>Insira seu email</Text>
          
          <TextInput
            style={styles.input}
            placeholder="E-mail"
            placeholderTextColor="#B3B3B3"
            value={emailDigitado}
            onChangeText={setEmailDigitado}
          />

          <Text style={[styles.description, {marginTop: 10}]}>Crie uma senha</Text>


          <View style={styles.senhaContainer}>
            <TextInput
              style={[styles.input, {borderWidth: 0, paddingHorizontal: 5}]}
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
              <Ionicons
                name={icone1}
                size={20}
                color="#333333"
              />
            </Pressable>
          </View>

          <View style={styles.senhaContainer}>
            <TextInput
              style={[styles.input, {borderWidth: 0, paddingHorizontal: 5}]}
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
              <Ionicons
                name={icone2}
                size={20}
                color="#333333"
              />
            </Pressable>
          </View>

          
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