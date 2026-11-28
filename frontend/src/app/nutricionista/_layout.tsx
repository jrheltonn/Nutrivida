import { Slot, router, usePathname } from "expo-router";
import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { Navbar } from "@/components/web/Navbar";
import { useAuth } from "@/context/AuthContext";

type PaginaAtiva = "dashboard" | "calendar" | "config" | "logout";

function getPaginaAtiva(pathname: string): PaginaAtiva {
  if (pathname.includes("/nutricionista/gradeCalendario")) return "calendar";
  if (pathname.includes("/nutricionista/layoutbase")) return "dashboard";
  return "dashboard";
}

export default function NutricionistaLayout() {
  const pathname = usePathname();
  const paginaAtiva = getPaginaAtiva(pathname);
  const { carregando, token, perfis } = useAuth();
  const isPublicRoute = [
    "/nutricionista/cadastro",
    "/nutricionista/loginweb",
  ].includes(pathname.toLowerCase());
  const autenticado = Boolean(token && perfis.includes("nutricionista"));

  useEffect(() => {
    if (!carregando && !isPublicRoute && !autenticado) {
      router.replace("/nutricionista/LoginWeb");
    }
  }, [autenticado, carregando, isPublicRoute]);

  if (isPublicRoute) {
    return <Slot />;
  }

  if (carregando || !autenticado) {
    return null;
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
