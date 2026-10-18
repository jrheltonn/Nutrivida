import { StyleSheet } from "react-native";
import { colors } from "../../../styles/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.secondary,
        
    },
    titulo: {
        fontSize: 18,
        fontWeight: "700",
        color: colors.titulo,
        marginBottom: 4,     
    },
    subtitulo: {
        fontSize: 14,
        color: colors.subtitulo,
        marginBottom: 4,
    },

    
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between',
        paddingHorizontal: 18,
        paddingVertical: 16,
        marginTop: 10,
        
        
    },
    iconsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 'auto',
    },
    notificacao: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#e5e7eb",
    },
    user: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#e5e7eb",
    },
    consultas: {
        marginTop: 20,
        marginBottom: 5,
        paddingHorizontal: 18,
        paddingVertical: 16,
        width: '100%',
        
        
    },
    cardHeader: {
        backgroundColor: "white",
        padding: 12,
        borderRadius: 8,
        width: 250,
        height: 120,
        justifyContent: "center",
    },
    cardHeaderPrimeiro: {
        borderColor: colors.primary,
        borderWidth: 2,
    },
    hora: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.subtitulo,
        borderRadius: 8,
        backgroundColor: colors.secondary,
    },
    lista: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 8,
    },
    statusContainer: {
        marginTop: 4,
        paddingVertical: 2,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },


    pacientes: {
        marginTop: 10,
        marginBottom: 10,
        paddingHorizontal: 18,
        paddingVertical: 16,
        width: '100%',
        backgroundColor: "white",
        borderRadius: 8,
        alignSelf: 'center',
        borderColor: '#d1d5db',
        height: '100%'
    },
    cabecalhoPacientes: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 0,
        marginTop: 10,
        marginLeft: 19,
    },
    tituloColuna: {
        fontSize: 16,
        fontWeight: "bold",
        color: colors.subtitulo,
    },
    colunaPaciente: {
        flex: 2,
    },
    colunaObjetivo: {
        flex: 1,
        textAlign: "center",
    },
    colunaUltimaConsulta: {
        flex: 1,
        textAlign: "center",
    },
    colunaAcoes: {
        flex: 1,
        textAlign: "center",
    },
    campoBusca: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 4,
        backgroundColor: colors.secondary,
        paddingHorizontal: 8,
        height: 35,
        width: 200,
    },
    lupa: {
        width: 20,
        height: 20,
    },
    inputBusca: {
        padding: 8,
        marginLeft: 8,
        width: '100%',
        height: '100%'
    },
    botaoAdicionar: {
        backgroundColor: colors.primary,
        marginLeft: 8,
        borderRadius: 4,
        paddingVertical: 8,
        paddingHorizontal: 16,
        height: 35,
    },
    textoBotaoAdicionar: {
        color: "white",
        fontWeight: "bold",
    },
    listaPacientes: {
        marginTop: 5,
        marginLeft: 20,
        marginRight: 10,
    },
    pacienteItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
    },
    pacienteAcaoBotao: {
        borderColor: colors.primary,
        borderWidth: 1,
        alignSelf: "center",
        paddingVertical: 8,
        paddingHorizontal: 18,
        borderRadius: 4,
    },
    verProntuario: {
        color: colors.primary,
        fontWeight: "bold",
        
    },
    pacienteInfo: {
        flexDirection: "row",
        alignItems: "center",
    },
    pacienteFoto: {
        width: 40,
        height: 40,
    },
    pacienteTexto: {
        marginLeft: 8,
    },
    pacienteObjetivoContainer: {
        flex: 1,
        alignItems: "center",
        opacity: 0.9,
        borderRadius: 50,
    },
    pacienteUltimaConsulta: {
        flex: 1,
        textAlign: "center",
    }
})