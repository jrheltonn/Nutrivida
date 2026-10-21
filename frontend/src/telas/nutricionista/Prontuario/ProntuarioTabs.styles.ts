import { StyleSheet } from "react-native";
import { colors } from "../../../styles/colors";
import { fonts } from "@/styles/fonts";

export const styles = StyleSheet.create({
    fundo: {
        backgroundColor: '#f8f9fa',
        flexDirection: 'column'
    },
    
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    
    dashboardContent: {
        paddingBottom: 24,
    },

    header: {
        width: '100%',
        height: 100,
        borderBottomColor: '#c6c6c6',
        borderBottomWidth: 1.5,
        padding: 10,
        flexDirection: 'row',
        backgroundColor: '#ffffffff',
    },

    containerD: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },

    blocoD: {
        borderWidth: 1,
        borderColor: '#c6c6c6',
        backgroundColor: '#ffffff',
        width: '95%',
        borderRadius: 18,
        alignSelf: 'center',
        marginTop: 40,
        padding: 20,
        flexDirection: 'column',
    },
    
    dashboardContentD: {
        paddingBottom: 24,
    },

    titleD: {
        fontSize: 18,
        fontFamily: fonts.semibold,
    },


    descriptionD: {
        fontSize: 17,
        color: '#707070',
        fontFamily: fonts.regular,
    },

    buttonD: {
        width: '100%',
        height: 40,
        backgroundColor: '#059669',
        marginTop: 15,
        borderRadius: 16,
        alignItems: 'center',
        padding: 8,
        marginBottom: 30
    },

    docContainerD: {
        flexDirection: 'row',
        borderBottomColor: '#c6c6c6',
        borderBottomWidth: 1,
        width: '100%',
        padding: 10,
        gap: 10,
        marginBottom: 10,
        alignItems: 'center'
    },

    containerAP: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },

    blocoAP: {
        borderWidth: 1,
        borderColor: '#c6c6c6',
        backgroundColor: '#ffffff',
        width: '95%',
        borderRadius: 18,
        alignSelf: 'center',
        marginTop: 40,
        padding: 30,
        flexDirection: 'column',
    },
    
    dashboardContentAP: {
        paddingBottom: 24,
    },

    titleAP: {
        fontSize: 18,
        fontFamily: fonts.semibold,
    },

    inputAP: {
        borderWidth: 1,
        borderColor: '#c6c6c6',
        backgroundColor: '#f8f9fa',
        width: '100%',
        height: 300,
        borderRadius: 18,
        alignSelf: 'center',
        marginTop: 20,
        padding: 20,
        flexDirection: 'column',
        textAlignVertical: 'top',
        fontFamily: fonts.regular,
        fontSize: 16,
    },

    buttonAP: {
        width: 190,
        height: 40,
        backgroundColor: '#059669',
        marginTop: 15,
        borderRadius: 16,
        alignItems: 'center',
        padding: 8,
        
    },
})