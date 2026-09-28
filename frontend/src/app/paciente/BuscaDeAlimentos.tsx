import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Pressable } from "react-native"; 
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "@/components/mobile/buscaDeAlimentos/searchBar";
import FoodItem from "@/components/mobile/buscaDeAlimentos/foodItem";
import { Navbar } from "@/components/web/Navbar";
import Navabar from "@/components/mobile/Navbarmob";

// mock de dados até a integração com a tabela TACO
const foodsMock = ['Iogurte natural', 'Banana prata', 'Ovo cozido', 'Cenoura cozida', 'Macarrão', 'Castanha-de-caju', 'Manteiga sem sal', 'Arroz integral', 'Tofu'];

export default function BuscaDeAlimentos() {

   const router = useRouter();
   
    return(
        <SafeAreaView
            style={styles.container}
        >

        <ScrollView>
            <View style={styles.header}>
                <Pressable
                    style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                    onPress={() => router.push("/")}
                    accessibilityRole="button"
                    accessibilityLabel="Back"
                >
                    <Ionicons name="arrow-back" size={20} color="333" />
                </Pressable>

                <Text style={styles.title}>
                    Busca de Alimentos
                </Text>

                </View>

            <SearchBar onSearch={(text) => console.log(text)} />

            <View style={styles.foodContainer}> 
                {foodsMock.map((food) => (
                <FoodItem key={food} name={food} onAdd={() => console.log(food)} />

                ))}
            </View> 

        </ScrollView>

        <Navabar activeTab={"Diario"}/>

        </SafeAreaView>
    );


}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFF',
        paddingHorizontal: 30,

    },

    header: {
        flexDirection: 'row',
        marginBottom: '4%',
        marginTop: '4%'
    },

    button: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    
    buttonPressed: {
        backgroundColor: '#eee',
    },

    title: {
        paddingHorizontal: '8%',
        paddingVertical: 1,
        color: '#000000',
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: 'Arial',
        marginLeft: 12,
    },

    foodContainer: {
        gap: 10,
        marginTop: 20,
        width: '100%',
    },

    
})

