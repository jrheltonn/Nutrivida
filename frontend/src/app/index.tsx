// npx expo start --web
import { Platform } from "react-native";
import LoginWeb from "../telas/nutricionista/LoginWeb";
import LoginMobile from "../telas/paciente/LoginMobile";

export default function Index() {
    return Platform.OS === "web" ? <LoginWeb /> : <LoginMobile />;
}