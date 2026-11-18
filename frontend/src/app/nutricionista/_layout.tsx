import { Slot, usePathname } from "expo-router";
import { View, StyleSheet } from "react-native";
import { Navbar } from "@/components/web/Navbar";

type PaginaAtiva =
  | "dashboard"
  | "calendar"
  | "dieta"
  | "mensagem"
  | "config"
  | "logout";

function getPaginaAtiva(pathname: string): PaginaAtiva {
  if (pathname.includes("/nutricionista/gradeCalendario")) return "calendar";
  if (pathname.includes("/nutricionista/planoAlimentar")) return "dieta";
  if (pathname.includes("/nutricionista/layoutbase")) return "dashboard";
  return "dashboard";
}

export default function NutricionistaLayout() {
  const pathname = usePathname();
  const paginaAtiva = getPaginaAtiva(pathname);
  const isPublicRoute = [
    "/nutricionista/cadastro",
    "/nutricionista/loginweb",
  ].includes(pathname.toLowerCase());

  if (isPublicRoute) {
    return <Slot />;
  }

  return (
    <View style={styles.container}>
      <Navbar page={paginaAtiva} pacienteSelecionado={false} />
      <View style={styles.content}>
        <Slot />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f8fafc",
  },
  content: {
    flex: 1,
  },
});
