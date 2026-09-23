 import { View, Text,StyleSheet } from "react-native";
 import {Image} from "expo-image";
export default function Diario() {
    return (
        <View
        style={styles.container}  
        >
            <Image  source={require('../Almoco.svg')} style={{ width: 100, height: 100 }}/>
           
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor:'#E5E5E5',

    },
    text:{
        color: '#000000'
    }

})