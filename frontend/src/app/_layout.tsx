// npx expo install @expo-google-fonts/outfit expo-font

import { Stack } from "expo-router";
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
        <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="nutricionista/Cadastro" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/home" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/diario" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/BuscaDeAlimentos" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/EsqueceuSenha" options={{ headerShown: false }} />
            <Stack.Screen name="nutricionista/calendario" options={{ headerShown: false }} />
            <Stack.Screen name="nutricionista/calendarioTeste" options={{ headerShown: false }} />
            <Stack.Screen name="nutricionista/novaConsultaTeste" options={{ headerShown: false }} />
            <Stack.Screen name="nutricionista/detalhesConsultaTeste" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/plano" options={{ headerShown: false }} />
            <Stack.Screen name="paciente/mensagens" options={{ headerShown: false }} />
        </Stack>
    );
}