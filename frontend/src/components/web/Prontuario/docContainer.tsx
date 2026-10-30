import { View, Text, Pressable } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { styles } from "@/telas/nutricionista/Prontuario/ProntuarioTabs.styles";

interface DocProps {
    nomeDoc: string;
    dataDoc: string;
}


export function DocContainer({ nomeDoc, dataDoc }: DocProps) {

    return (
                
                <View style={styles.docContainerD}>
                    <Ionicons name="document-outline" size={35} color="#333" />
                    <View style={{flexDirection: 'column', gap: 3}}>
                        <Text style={[styles.titleD, {fontSize: 16}]}>{nomeDoc}</Text>
                        <Text style={[styles.descriptionD, {fontSize: 15}]}>Adicionado em {dataDoc}</Text>
                    </View>
                    <View style={{marginLeft: 'auto', flexDirection: 'row', gap: 10}}>
                        <Pressable
                            onPress={() => console.log('teste deletar')}
                        >
                            <Ionicons name="trash-outline" size={30} color="#333" />
                        </Pressable>

                        <Pressable
                            onPress={() => console.log('teste baixar')}
                        >
                            <Ionicons name="download-outline" size={30} color="#333" />
                        </Pressable>
                        
                    </View>
                </View>

    );
}
