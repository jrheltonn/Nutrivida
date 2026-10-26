// npx expo start --web
import { Platform } from "react-native";
import LoginWeb from "../telas/nutricionista/LoginCadastro/LoginWeb";
import LoginMobile from "../telas/paciente/Login/LoginMobile";

export default function Index() {
    return <LoginMobile />;
    // Platform.OS === "web" ? <LoginWeb /> : 
}