// npx expo install @expo-google-fonts/outfit expo-font

import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import {
  AuthProviderNutricionista,
  AuthProviderPaciente,
} from "@/context/AuthContext";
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
    <AuthProviderNutricionista>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="paciente/home" options={{ headerShown: false }} />
        <Stack.Screen name="paciente/diario" options={{ headerShown: false }} />
        <Stack.Screen
          name="paciente/BuscaDeAlimentos"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="paciente/EsqueceuSenha"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="paciente/plano" options={{ headerShown: false }} />
        <Stack.Screen
          name="paciente/mensagens"
          options={{ headerShown: false }}
        />
      </Stack>
    </AuthProviderNutricionista>
  );
}
