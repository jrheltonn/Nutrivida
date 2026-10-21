import { View, Text, Pressable } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { styles } from "@/telas/nutricionista/Prontuario/ProntuarioTabs.styles";

interface DiarioProps {
    refeicao: string;
    hora: string;
    kcal: number;
    descricao: string;
    finalizado: boolean;
}


export function DiarioContainer({ refeicao, hora, kcal, descricao, finalizado }: DiarioProps) {
    const color = finalizado ? "#27ae60" : "#77848C"

    return (
                
                <View style={styles.docContainerD}>
                   
                    <Ionicons name="checkmark-circle-outline" size={35} color={ color } />
                    <View style={{flexDirection: 'column', gap: 3}}>
                        <Text style={[styles.titleD, {fontSize: 17}]}>{refeicao}  ({hora})</Text>
                        <Text style={[styles.descriptionD, {fontSize: 15}]}>{descricao}</Text>
                    </View>
                    <View style={{marginLeft: 'auto', flexDirection: 'row', gap: 10}}>
                        <Text style={[styles.descriptionD, {fontSize: 18}]}>{kcal} kcal</Text>
                    </View>
                </View>

    );
}
