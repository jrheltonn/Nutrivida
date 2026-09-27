import React, { useRef } from "react";
import { Animated, Image, Pressable, Text, TextInput, View, } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Select from "react-select";
import { styles, selectStyles } from "./Cadastro.styles";

//imports:
//npm install react-select

export default function Cadastro() {
  const scale = useRef(new Animated.Value(1)).current;

  const options = [
    { value: "crn1", label: "CRN 1" },
    { value: "crn2", label: "CRN 2" },
    { value: "crn3", label: "CRN 3" },
  ];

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
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Nome</Text>

              <TextInput
                style={styles.input}
                placeholder="Informe seu nome completo"
                placeholderTextColor="#B3B3B3"
                secureTextEntry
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
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>
                Número de inscrição profissional
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Informe seu número de inscrição"
                placeholderTextColor="#B3B3B3"
                secureTextEntry
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Senha</Text>

              <TextInput
                style={styles.input}
                placeholder="Crie sua senha"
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
          source={require("../../../assets/images/login-top.jpg")}
          style={styles.image}
        />
      </View>
    </View>
  );
}