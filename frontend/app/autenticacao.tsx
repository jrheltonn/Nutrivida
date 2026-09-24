import { useState } from "react";
import { View, TextInput, Button, Text, Pressable, StyleSheet } from "react-native";
import { signup } from "@/services/signupService";
import { signin } from "@/services/signinService";
import { router } from "expo-router";

export default function TelaLogin() {

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");

  //const [emailSignin, setEmailSignin] = useState("");
  //const [senhaSignin, setSenhaSignin] = useState(""); 
   
  const [errorSignup, setErrorSignup] = useState<string | null>(null);
  const [errorSignin, setErrorSignin] = useState<string | null>(null);  
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setErrorSignup(null);
    setLoading(true);
    try {
      const result = await signup({ nome, email, senha });
      console.log(result.accessToken, "login bem sucedido");
    } catch (err) {
      setErrorSignup(err instanceof Error ? err.message : "Erro no login");
    } finally {
      setLoading(false);
    }
  }


  async function handleSignin() {
    setErrorSignin(null);
    setLoading(true);
    try {
      const result = await signin({ email, senha });
      console.log(result.accessToken, "login bem sucedido");
    } catch (err) {
      setErrorSignin(err instanceof Error ? err.message : "Erro no login");
    } finally {
      setLoading(false);
    }
  }



  return (
    <View>

      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} autoCapitalize="none" />  
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      {errorSignup && <Text style={{ color: "red" }}>{errorSignup}</Text>}
      <Button title={loading ? "Entrando..." : "singup"} onPress={handleLogin} disabled={loading} />


      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />
      {errorSignin && <Text style={{ color: "red" }}>{errorSignin}</Text>}
      <Button title={loading ? "Entrando..." : "singin"} onPress={handleSignin} disabled={loading} />


      <Pressable onPress={() => router.push("/")} style={styles.botao}>
        <Text style={styles.botaoTexto}>voltar</Text>
      </Pressable>        


    </View>
  );
}


const styles = StyleSheet.create({
    botao: {
        marginTop: 20,
        backgroundColor: '#2E8B57',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    botaoTexto: {
        color: '#fff',
        fontWeight: 'bold',
    },    
})