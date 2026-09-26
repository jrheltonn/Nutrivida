// npx expo start --web
import { Platform } from "react-native";
import LoginWeb from "../src/telas/nutricionista/LoginWeb";
import LoginMobile from "../src/telas/paciente/LoginMobile";

export default function Index() {
    return Platform.OS === "web" ? <LoginWeb /> : <LoginMobile />;
}