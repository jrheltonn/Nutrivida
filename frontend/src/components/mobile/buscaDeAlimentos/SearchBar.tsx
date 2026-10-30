import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { StyleSheet, TextInput, View, Pressable } from "react-native";
import { fonts } from "@/styles/fonts";

type SearchBarProps = {
    placeholder?: string;
    onSearch?: (text: string) => void;
};

export default function SearchBar({
    placeholder = 'Pesquisar alimento...',
    onSearch,
}: SearchBarProps) {
    const [text, setText] = useState('');

    function handleChangeText(text:string ){
            setText(text)
            onSearch?.(text)
    }
    
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                value={text}
                onChangeText={handleChangeText}
                placeholder={placeholder}
                placeholderTextColor="#B3B3B3"
                returnKeyType="search"
                onSubmitEditing={() => onSearch?.(text)}
                autoCorrect={false}
            />

            <View
                style={ [styles.button]}
                accessibilityRole="button"
                accessibilityLabel="Search"
            >
                <Ionicons name="search" size={20} color= {text?"#7cbf87": "333"} />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 20,
        backgroundColor: '#fff',
        paddingHorizontal: '4%',
    },

    button: {
        width: '12%',
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonPressed: {
        borderColor:'#D8F3DC'
    },
    
    input: {
        flex: 1,
        height: "100%",
        fontSize: 16,
        color: '#000',
        paddingLeft: '1%',
        fontFamily: fonts.regular,
    },

});

