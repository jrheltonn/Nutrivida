// npx expo install @expo-google-fonts/outfit expo-font
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { Stack, useRouter, useSegments } from "expo-router";
import { useFonts } from "expo-font";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  Outfit_800ExtraBold,
} from "@expo-google-fonts/outfit";
import { Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";
import Feather from "@expo/vector-icons/Feather";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";

const ROTAS_PUBLICAS_NUTRI = ["Cadastro", "LoginWeb"];
const ROTAS_PUBLICAS_PACIENTE = ["EsqueceuSenha", "LoginMobile"];

function verificarRotaPublica(segments: string[]): boolean {
  if(segments.length === 0 || segments[0] === "index") return true;

  if (
    segments[0] === "nutricionista" &&
    ROTAS_PUBLICAS_NUTRI.includes(segments[1])
  ) {
    return true;
  }

  if (
    segments[0] === "paciente" &&
    ROTAS_PUBLICAS_PACIENTE.includes(segments[1])
  ) {
    return true;
  }

  return false;
}

function NavegacaoProtegida() {
  const { token, tipoUsuario, primeiroAcesso, carregando } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const rotaPublica = verificarRotaPublica(segments);

  useEffect(() => {
    if (carregando) return;

    // sem token em rota privada (ex: guia anonima colando url)
    if (!token && !rotaPublica){
      router.replace("/");
      return;
    }

    // controle de perfil (paciente tentando abrir rota de nutri ou vice-versa)
    if (token && tipoUsuario === "paciente" && segments[0] === "nutricionista") {
      router.replace("/paciente/home");
      return;
    }

    if (token && tipoUsuario === "nutricionista" && segments[0] === "paciente") {
      router.replace("/nutricionista/layoutbase" as any);
      return;
    }

    // trava de primeiro acesso do paciente
    const naAreaPaciente = segments[0] === "paciente";
    const naTelaPrimeiroAcesso = segments[1] === "primeiroAcesso";

    if (
      tipoUsuario === "paciente" && 
      primeiroAcesso && 
      naAreaPaciente && 
      !naTelaPrimeiroAcesso
    ) {
      router.replace("/paciente/primeiroAcesso");
    } else if (
      tipoUsuario === "paciente" && 
      !primeiroAcesso && 
      naTelaPrimeiroAcesso
    ) {
      router.replace("/paciente/home");
    }
  }, [token, tipoUsuario, primeiroAcesso, carregando, segments, rotaPublica, router]);

  // evita "flash" da tela protegida antes do redirecionamento acontecer
  if((carregando || !token) && !rotaPublica){
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center"}}>
        <ActivityIndicator size="large" color="#10B981" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="paciente/primeiroAcesso" options={{ headerShown: false }} />
      <Stack.Screen name="paciente/home" options={{ headerShown: false }} />
      <Stack.Screen name="paciente/diario" options={{ headerShown: false }} />
      <Stack.Screen name="paciente/BuscaDeAlimentos" options={{ headerShown: false }} />
      <Stack.Screen name="paciente/EsqueceuSenha" options={{ headerShown: false }} />
      <Stack.Screen name="paciente/plano" options={{ headerShown: false }} />
      <Stack.Screen name="paciente/mensagens" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    Inter_400Regular,
    Inter_700Bold,

    ...Feather.font,
    ...Entypo.font,
    ...AntDesign.font,
    ...MaterialIcons.font,
    ...Octicons.font,
  });

  if (fontError) {
    throw fontError;
  }

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AuthProvider>
      <NavegacaoProtegida />
    </AuthProvider>
  );
}