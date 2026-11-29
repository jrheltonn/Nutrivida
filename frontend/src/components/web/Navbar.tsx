//--------------------------------------------------SEÇÃO DE IMPORTS-----------------------------------------------------------------------------------------------
import { View, Pressable, StyleSheet, Animated } from "react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Octicons from "@expo/vector-icons/Octicons";
import { router } from "expo-router";
import { useAuth } from "@/context/AuthContext";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
//Os tipos de páginas presentes no projeto
type PaginaAtiva = "dashboard" | "calendar" | "config" | "logout";
//Propriedades que a parte superior e inferior da navBar recebe. A página que ta ativa(ativo), a função que muda a variavel ativo(setAtivo) e a posição do elemento animado(posicaoY)
type Props = {
  ativo: PaginaAtiva;
  selecionarPagina: (pagina: PaginaAtiva) => void;
};
type ElementRef = React.ComponentRef<typeof View>;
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
  const posicaoY = useMemo(() => new Animated.Value(0), []);
  const navbarRef = useRef<ElementRef>(null);
  const itensRef = useRef<Partial<Record<PaginaAtiva, ElementRef | null>>>({});

  const moverIndicador = useCallback(
    (pagina: PaginaAtiva) => {
      const navbar = navbarRef.current;
      const item = itensRef.current[pagina];
      if (!navbar || !item) return;

      navbar.measureInWindow((_, navbarY) => {
        item.measureInWindow((_, itemY) => {
          Animated.spring(posicaoY, {
            toValue: itemY - navbarY,
            useNativeDriver: true,
            damping: 13,
            stiffness: 100,
            mass: 0.8,
          }).start();
        });
      });
    },
    [posicaoY],
  );

  const selecionarPagina = useCallback(
    (pagina: PaginaAtiva) => {
      setAtivo(pagina);
      moverIndicador(pagina);
    },
    [moverIndicador],
  );

  useEffect(() => {
    // Keep the selected item aligned with route changes from outside the navbar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAtivo(page);
    moverIndicador(page);
  }, [page, moverIndicador]);

  return (
    <>
      <View ref={navbarRef} style={styles.navbar}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.quadrado_ativo,
            {
              transform: [{ translateY: posicaoY }],
            },
          ]}
        />
        <Superior
          ativo={ativo}
          selecionarPagina={selecionarPagina}
          itensRef={itensRef}
          moverIndicador={moverIndicador}
          pacienteSelecionado={pacienteSelecionado}
        />
        <Inferior
          ativo={ativo}
          selecionarPagina={selecionarPagina}
          itensRef={itensRef}
        />
      </View>
    </>
  );
}
//Parte superior da Navbar
function Superior({
  ativo,
  selecionarPagina,
  itensRef,
  moverIndicador,
  pacienteSelecionado,
}: Props & {
  pacienteSelecionado: boolean;
  itensRef: React.MutableRefObject<
    Partial<Record<PaginaAtiva, ElementRef | null>>
  >;
  moverIndicador: (pagina: PaginaAtiva) => void;
}) {
  return (
    <>
      <View style={styles.container}>
        <View style={styles.quadrado_logo}>
          <Ionicons name="leaf-outline" size={24} color="white" />
        </View>
        <View style={styles.menu}>
          <Pressable
            ref={(ref) => {
              itensRef.current.dashboard = ref;
            }}
            onLayout={() => {
              if (ativo === "dashboard") moverIndicador("dashboard");
            }}
            style={styles.item}
            onPress={() => {
              selecionarPagina("dashboard");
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
            ref={(ref) => {
              itensRef.current.calendar = ref;
            }}
            onLayout={() => {
              if (ativo === "calendar") moverIndicador("calendar");
            }}
            style={styles.item}
            onPress={() => {
              selecionarPagina("calendar");
              router.push("/nutricionista/gradeCalendario");
            }}
          >
            <FontAwesome6
              name="calendar"
              size={24}
              color={ativo === "calendar" ? "#10b981" : "#6b7280"}
            />
          </Pressable>
        </View>
      </View>
    </>
  );
}
//Parte inferior da Navbar
function Inferior({
  ativo,
  selecionarPagina,
  itensRef,
}: Props & {
  itensRef: React.MutableRefObject<
    Partial<Record<PaginaAtiva, ElementRef | null>>
  >;
}) {
  const { logout } = useAuth();
  const [saindo, setSaindo] = useState(false);

  const sair = async () => {
    if (saindo) return;
    setSaindo(true);
    selecionarPagina("logout");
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
          ref={(ref) => {
            itensRef.current.config = ref;
          }}
          onLayout={() => {
            if (ativo === "config") selecionarPagina("config");
          }}
          style={styles.item}
          onPress={() => selecionarPagina("config")}
        >
          <Octicons
            name="gear"
            size={24}
            color={ativo === "config" ? "#10b981" : "#6b7280"}
          />
        </Pressable>
        <Pressable
          ref={(ref) => {
            itensRef.current.logout = ref;
          }}
          onLayout={() => {
            if (ativo === "logout") selecionarPagina("logout");
          }}
          style={styles.item}
          disabled={saindo}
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
    justifyContent: "space-between",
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
    left: 30,
    top: 0,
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
