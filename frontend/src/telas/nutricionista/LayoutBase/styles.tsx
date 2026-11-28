import { StyleSheet } from "react-native";
import { colors } from "../../../styles/colors";
import { fonts } from "../../../styles/fonts";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.secondary,
    },
    dashboardContent: {
        paddingBottom: 24,
    },
    titulo: {
        fontSize: 18,
        fontFamily: fonts.bold,
        color: colors.titulo,
        marginBottom: 4,     
    },
    subtitulo: {
        fontSize: 14,
        fontFamily: fonts.regular,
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
        marginTop: 20,
        marginBottom: 20,
        gap: 16,
    },
    headerCompact: {
        alignItems: "flex-start",
        flexWrap: "wrap",
        paddingHorizontal: 14,
        marginTop: 12,
        marginBottom: 12,
    },
    iconsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconsContainerCompact: {
        marginLeft: "auto",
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
        marginBottom: 20,
        paddingHorizontal: 18,
        paddingVertical: 16,
        width: '100%',
        maxWidth: 1400,
    },
    consultaItem: {
        marginRight: 10,
    },
    cardHeader: {
        backgroundColor: "white",
        padding: 12,
        borderRadius: 8,
        width: 250,
        minHeight: 120,
        justifyContent: "center",
    },
    cardHeaderCompact: {
        width: 220,
        minHeight: 112,
    },
    cardHeaderPrimeiro: {
        borderColor: colors.primary,
        borderWidth: 2,
    },
    hora: {
        fontSize: 16,
        fontFamily: fonts.bold,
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
        marginTop: 20,
        marginBottom: 20,
        paddingHorizontal: 18,
        paddingVertical: 16,
        width: '100%',
        backgroundColor: "white",
        borderRadius: 8,
        alignSelf: "center",
    },
    pacientesHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginBottom: 16,
        minHeight: 60,
    },
    pacientesHeaderCompact: {
        flexWrap: "wrap",
        alignItems: "stretch",
    },
    tabelaPacientes: {
        width: "100%",
    },
    tabelaPacientesCompact: {
        minWidth: 720,
    },
    tabelaScrollContent: {
        flexGrow: 1,
        width: "100%",
    },
    cabecalhoPacientes: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    tituloColuna: {
        fontSize: 16,
        fontFamily: fonts.bold,
        color: colors.subtitulo,
    },
    colunaPaciente: {
        flex: 2,
    },
    colunaPlano: {
        flex: 0.55,
        alignItems: "center",
        justifyContent: "center",
    },
    colunaPlanoCabecalho: {
        flex: 0.55,
        textAlign: "center",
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
        width: 220,
        minWidth: 160,
    },
    campoBuscaCompact: {
        width: "100%",
        flexBasis: "100%",
    },
    lupa: {
        width: 20,
        height: 20,
    },
    inputBusca: {
        padding: 8,
        marginLeft: 8,
    },
    botaoAdicionar: {
        backgroundColor: colors.primary,
        marginLeft: 8,
        borderRadius: 4,
        paddingVertical: 8,
        paddingHorizontal: 16,
        height: 35,
        justifyContent: "center",
    },
    botaoAdicionarCompact: {
        marginLeft: 0,
        alignSelf: "flex-start",
    },
    textoBotaoAdicionar: {
        color: "white",
        fontFamily: fonts.bold,
    },
    listaPacientes: {
        marginTop: 16,
    },
    listaPacientesScroll: {
        marginTop: 10,
        height: 300,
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
    pacienteAcoes: {
        flex: 1,
        gap: 6,
        alignItems: "stretch",
    },
    pacienteBotaoAcoes: {
        alignSelf: "stretch",
        paddingVertical: 6,
        paddingHorizontal: 4,
    },
    botaoIconePlano: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.primary,
    },
    verProntuario: {
        color: colors.primary,
        fontFamily: fonts.bold,
        textAlign: "center",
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