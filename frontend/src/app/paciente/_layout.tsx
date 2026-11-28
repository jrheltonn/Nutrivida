import { Stack, router, usePathname } from "expo-router";
import React, { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

export default function PacienteLayout() {
  const pathname = usePathname();
  const { carregando, token, perfis } = useAuth();
  const isPublicRoute = [
    "/paciente/loginmobile",
    "/paciente/esqueceusenha",
  ].includes(pathname.toLowerCase());
  const autenticado = Boolean(token && perfis.includes("paciente"));

  useEffect(() => {
    if (!carregando && !isPublicRoute && !autenticado) {
      router.replace("/paciente/LoginMobile");
    }
  }, [autenticado, carregando, isPublicRoute]);

  if (!isPublicRoute && (carregando || !autenticado)) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home" />
      <Stack.Screen name="diario" />
      <Stack.Screen name="BuscaDeAlimentos" />
      <Stack.Screen name="EsqueceuSenha" />
      <Stack.Screen name="LoginMobile" />
      <Stack.Screen name="plano" />
      <Stack.Screen name="mensagens" />
      <Stack.Screen name="primeiroAcesso" />
    </Stack>
  );
}
