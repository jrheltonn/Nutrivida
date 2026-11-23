//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Pressable, Image, StyleSheet, Animated } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Feather from "@expo/vector-icons/Feather";
import Octicons from "@expo/vector-icons/Octicons";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Os tipos de páginas presentes no projeto
type PaginaAtiva =
  | "dashboard"
  | "calendar"
  | "dieta"
  | "mensagem"
  | "config"
  | "logout";
//Propriedades que a parte superior e inferior da navBar recebe. A página que ta ativa(ativo), a função que muda a variavel ativo(setAtivo) e a posição do elemento animado(posicaoY)
type Props = {
  ativo: PaginaAtiva;
  setAtivo: React.Dispatch<React.SetStateAction<PaginaAtiva>>;
  posicaoY: Animated.Value;
};
//--------------------------------------------------ELEMENTO ANIMADO(POSIÇÃO)--------------------------------------------------------------------------------
const posicoes: Record<PaginaAtiva, number> = {
  dashboard: 0,
  calendar: 68,
  dieta: 136,
  mensagem: 204,
  config: 592,
  logout: 660,
};
//--------------------------------------------------FUNÇÃO PARA MUDAR DE PÁGINA--------------------------------------------------------------------------------
function mudarPagina(
  ativo: PaginaAtiva,
  setAtivo: React.Dispatch<React.SetStateAction<PaginaAtiva>>,
  posicaoY: Animated.Value,
) {
  setAtivo(ativo);
  //Quadrado com comportamento de mola
  Animated.spring(posicaoY, {
    toValue: posicoes[ativo],
    useNativeDriver: true,
    damping: 13,
    stiffness: 100,
    mass: 0.8,
  }).start();
}
//--------------------------------------------------COMPONENTE NAVBAR WEB(NUTRICIONISTA)---------------------------------------------------------------------
export function Navbar({
  page,
  pacienteSelecionado,
}: {
  page: PaginaAtiva; //Indica a página em que o nutricionista ta
  pacienteSelecionado: boolean; //É um booleano que indica se o nutricionista selecionou um paciente
}) {
  //Detecta a página atual que o nutricionista está
  const [ativo, setAtivo] = useState<PaginaAtiva>(page);
  //Indica a posição em que o quadrado verde claro deve estar
  const posicaoY = useRef(new Animated.Value(posicoes[page])).current;

  useEffect(() => {
    setAtivo(page);
    Animated.spring(posicaoY, {
      toValue: posicoes[page],
      useNativeDriver: true,
      damping: 13,
      stiffness: 100,
      mass: 0.8,
    }).start();
  }, [page, posicaoY]);

  return (
    <>
      <View style={styles.navbar}>
        <Superior
          ativo={ativo}
          setAtivo={setAtivo}
          posicaoY={posicaoY}
          pacienteSelecionado={pacienteSelecionado}
        />
        <Inferior ativo={ativo} setAtivo={setAtivo} posicaoY={posicaoY} />
      </View>
    </>
  );
}
//Parte superior da Navbar
function Superior({
  ativo,
  setAtivo,
  posicaoY,
  pacienteSelecionado,
}: Props & { pacienteSelecionado: boolean }) {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.quadrado_logo}>
          <Ionicons name="leaf-outline" size={24} color="white" />
        </View>
        <View style={styles.menu}>
          <Animated.View
            style={[
              styles.quadrado_ativo,
              {
                transform: [
                  {
                    translateY: posicaoY,
                  },
                ],
              },
            ]}
          />
          <Pressable
            style={styles.item}
            onPress={() => {
              mudarPagina("dashboard", setAtivo, posicaoY);
              router.push("/nutricionista/layoutbase");
            }}
          >
            <MaterialCommunityIcons
              name="grid"
              size={24}
              color={ativo === "dashboard" ? "#10b981" : "#6b7280"}
            />
          </Pressable>
          <Pressable
            style={styles.item}
            onPress={() => {
              mudarPagina("calendar", setAtivo, posicaoY);
              router.push("/nutricionista/gradeCalendario");
            }}
          >
            <FontAwesome6
              name="calendar"
              size={24}
              color={ativo === "calendar" ? "#10b981" : "#6b7280"}
            />
          </Pressable>
          <Pressable
            disabled={!pacienteSelecionado}
            style={styles.item}
            onPress={() => {
              mudarPagina("dieta", setAtivo, posicaoY);
              router.push("/nutricionista/planoAlimentar");
            }}
          >
            <Image
              source={require("../../../assets/images/fork-and-knife.png")}
              style={{
                width: 24,
                height: 24,
                tintColor: !pacienteSelecionado
                  ? "#CBD5E1"
                  : ativo === "dieta"
                    ? "#10b981"
                    : "#6b7280",
              }}
            />
          </Pressable>
          <Pressable
            style={styles.item}
            onPress={() => {
              mudarPagina("mensagem", setAtivo, posicaoY);
              //router.push("/nutricionista/mensagens");
            }}
          >
            <Feather
              name="message-circle"
              size={24}
              color={ativo === "mensagem" ? "#10b981" : "#6b7280"}
            />
          </Pressable>
        </View>
      </View>
    </>
  );
}
//Parte inferior da Navbar
function Inferior({ ativo, setAtivo, posicaoY }: Props) {
  const { logout } = useAuth();

  const sair = async () => {
    mudarPagina("logout", setAtivo, posicaoY);
    try {
      await logout();
    } finally {
      router.replace("/" as any);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.menu}>
        <Pressable
          style={styles.item}
          onPress={() => mudarPagina("config", setAtivo, posicaoY)}
        >
          <Octicons
            name="gear"
            size={24}
            color={ativo === "config" ? "#10b981" : "#6b7280"}
          />
        </Pressable>
        <Pressable
          style={styles.item}
          onPress={sair}
        >
          <MaterialCommunityIcons
            name="logout"
            size={24}
            color={ativo === "logout" ? "#10b981" : "#6b7280"}
          />
        </Pressable>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Barra completa vertical
  navbar: {
    position: "relative",
    width: 100,
    height: "100%",
    alignItems: "center",
    gap: 300,
    backgroundColor: "#F8FAFC",
    borderRightWidth: 2,
    borderRightColor: "#E5E7EB",
  },
  //Representa o container superior e inferior
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 28,
  },
  //Quadrado verde escuro com a logo do app
  quadrado_logo: {
    width: 40,
    height: 40,
    backgroundColor: "#10b981",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  //Quadrado para indicar em qual seção o nutricionista está
  quadrado_ativo: {
    position: "absolute",
    width: 40,
    height: 40,
    backgroundColor: "rgba(16,185,129,0.12)",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  //Estilo base para todo os botões
  item: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  
  menu: {
    position: "relative",
    gap: 28,
    alignItems: "center",
  },
});