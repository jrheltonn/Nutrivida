import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";

type AlimentoItemProps = {
    name: string;
    onAdd?: () => void;
};

export default function FoodItem({ name, onAdd }: AlimentoItemProps) {

    return (
        <View style={styles.container}>
            <Text style={styles.name} numberOfLines={1}> {name} </Text>

            <Pressable
                style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                onPress={onAdd}
                accessibilityRole="button"
                accessibilityLabel={`Add${name}`}
            >
                <Ionicons name="add" size={20} color="333" />

            </Pressable>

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
        borderColor: '#6B7280',
        borderRadius: 8,
        backgroundColor: '#fff',
        paddingHorizontal: '4%',
    },
    
    button: {
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#D8F3DC',
        borderRadius: 90,
    },

    buttonPressed: {
        backgroundColor: '#eee',
    },
    
    name: {
        flex: 1,
        fontSize: 16,
        color: '#6B7280',
        paddingRight: 12,
    },

});

