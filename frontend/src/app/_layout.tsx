// npx expo install @expo-google-fonts/outfit expo-font

import { Stack } from "expo-router";
import { AuthProvider } from "@/context/AuthContext";
import {
    useFonts,
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
} from "@expo-google-fonts/outfit";

export default function RootLayout() {
    useFonts({
        Outfit_400Regular,
        Outfit_500Medium,
        Outfit_600SemiBold,
        Outfit_700Bold,
        Outfit_800ExtraBold,
    });

    return (
      <AuthProvider>
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/home" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/diario" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/BuscaDeAlimentos" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/EsqueceuSenha" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/plano" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/mensagens" options={{ headerShown: false }} />
        </Stack>
      </AuthProvider>
    );
}