import { View, Modal, StyleSheet, Text, Pressable, TextInput } from "react-native";
import { useState } from "react";
import { fonts } from "@/styles/fonts";
import { Ionicons } from "@expo/vector-icons";



export interface FoodDetails {
    id: number;
    nome: string;
    proteina: number;
    carb: number;
    gordura: number;
    kcal: number;
}

interface ModalDetalhesFoodProps {
    food: FoodDetails | null;
    visible: boolean;
    onClose: () => void;
    onInclude?: (gramas: number) => void | Promise<void>;
    carregando?: boolean;
}



export default function ModalAlimento({
    visible,
    food,
    onClose,
    onInclude,
    carregando = false,
}: ModalDetalhesFoodProps) {

    const [valor, setValor] = useState('100');
    const [gramas, setGramas] = useState(100);

    if (!food) return null;

    const totalMacros = food.proteina + food.carb + food.gordura;

    const larguraMacro = (valorMacro: number): `${number}%` =>
        totalMacros > 0
            ? `${(valorMacro * 100) / totalMacros}%`
            : '0%';

    const adicionar = () => {
        if (carregando || gramas <= 0) {
            return;
        }

        void onInclude?.(gramas);
    };

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}>

            <View style={styles.modalOverlay}>

                <View style={styles.container}>

                    <View >

                        <View style={styles.header}>
                            <Text style={styles.title}>
                                Adicionar Alimento
                            </Text>
                            <Text style={styles.description}>
                                Informe a quantidade consumida e acompanhe a sua alimentação diária!
                            </Text>

                        </View>

                        <View style={styles.greenContainer}>
                            <Text style={styles.foodName}>
                                {food.nome}
                            </Text>



                            <Text style={styles.info}>
                                100 g | {food.kcal} kcal
                            </Text>

                            <View style={styles.linha}>

                                <View style={styles.gramatura}>

                                    <View style={[styles.linha, { width: '80%' }]}>
                                        <TextInput
                                            value={valor}
                                            keyboardType="numeric"
                                            maxLength={5}
                                            onChangeText={(valor) => {
                                                const valorNumero = Number(valor)

                                                if (valorNumero >= 0) {
                                                    setGramas(valorNumero);
                                                    setValor(valor)
                                                }
                                                else {
                                                    setGramas(0);
                                                    setValor(valor)
                                                }

                                            }}

                                            style={{
                                                marginLeft: 10,
                                                width: '70%',
                                                height: '100%',
                                                fontSize: 20,
                                                fontWeight: 'bold',
                                                fontFamily: fonts.regular,
                                                color: '#1b4332'
                                            }}
                                        />

                                        <Text style={{ fontSize: 20, fontWeight: 'light', color: '#707070', textAlign: 'left' }}> g </Text>

                                    </View>

                                    <View style={{ flexDirection: 'column', justifyContent: 'space-between', height: '90%', marginVertical: 3, marginRight: 3.5 }}>

                                        <Pressable
                                            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, { textAlignVertical: 'top', marginTop: 3 }]}
                                            onPress={() => {
                                                setGramas(gramas + 10);
                                                setValor(String(gramas + 10));
                                            }}
                                            accessibilityRole="button"
                                            accessibilityLabel="Adicionar 10 gramas"
                                        >
                                            <Ionicons name="chevron-up" size={17} color="#1b4332" />
                                        </Pressable>

                                        <Pressable
                                            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, { textAlignVertical: 'bottom', marginBottom: 3 }]}
                                            onPress={() => {
                                                const novoValor = Math.max(0, gramas - 10);

                                                setGramas(novoValor);
                                                setValor(String(novoValor));
                                            }}
                                            accessibilityRole="button"
                                            accessibilityLabel="Reduzir 10 gramas"
                                        >
                                            <Ionicons name="chevron-down" size={17} color="#1b4332" />
                                        </Pressable>

                                    </View>


                                </View>

                               
                                <View style={{
                                    backgroundColor: '#059669',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    borderRadius: 10,
                                    flexDirection: "row",
                                    paddingVertical: 12,       
                                    paddingHorizontal: 12,
                                    marginTop:8,         
                                    

                                }}>

                                    <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 10, color: '#ffff' }}> {((gramas * food.kcal) / 100).toFixed(0)} </Text>
                                    <Text style={{ fontSize: 20, fontWeight: 'light', color: '#ffffff' }}> kcal </Text>
                                </View>

                            </View>

                            

                        </View>


                        <View>

                            <View style={styles.linha}>
                                <Text style={styles.macros}>
                                    Proteínas
                                </Text>
                                <Text style={styles.macrosGramas}>
                                    {((food.proteina * gramas) / 100).toFixed(2)}g
                                </Text>
                            </View>
                            <View style={styles.barraFundo}>
                                <View
                                    style={[
                                        styles.porcentagemMacro,
                                        {
                                            width: larguraMacro(food.proteina),
                                            backgroundColor: '#67BD6E',
                                        },
                                    ]}
                                />
                            </View>

                            <View style={styles.linha}>
                                <Text style={styles.macros}>
                                    Carboidratos
                                </Text>
                                <Text style={styles.macrosGramas}>
                                    {((food.carb * gramas) / 100).toFixed(2)}g
                                </Text>
                            </View>
                            <View style={styles.barraFundo}>
                                <View
                                    style={[
                                        styles.porcentagemMacro,
                                        {
                                            width: larguraMacro(food.carb),
                                            backgroundColor: '#F8D558',
                                        },
                                    ]}
                                />
                            </View>

                            <View style={styles.linha}>
                                <Text style={styles.macros}>
                                    Gorduras
                                </Text>
                                <Text style={styles.macrosGramas}>
                                    {((food.gordura * gramas) / 100).toFixed(2)}g
                                </Text>
                            </View>
                            <View style={styles.barraFundo}>
                                <View
                                    style={[
                                        styles.porcentagemMacro,
                                        {
                                            width: larguraMacro(food.gordura),
                                            backgroundColor: '#F47551',
                                        },
                                    ]}
                                />
                            </View>

                        </View>



                        <View style={styles.footer}>
                            <Pressable
                                disabled={carregando}
                                onPress={onClose}>
                                <Text style={styles.cancelButton}> Cancelar </Text>
                            </Pressable>

                            <Pressable
                                onPress={adicionar}
                                disabled={carregando || gramas <= 0}
                                style={({ pressed }) => [
                                    styles.addButton,
                                    (carregando || gramas <= 0) && styles.addButtonDisabled,
                                    pressed && { opacity: 0.8 },
                                ]}
                                accessibilityRole="button"
                                accessibilityLabel="Adicionar alimento ao diário"
                            >
                                <Text style={{ color: '#fff', fontFamily: fonts.regular }}>
                                    {carregando ? 'Salvando...' : 'Adicionar'}
                                </Text>
                            </Pressable>
                        </View>



                    </View>

                </View>

            </View>
        </Modal >


    );
}



const styles = StyleSheet.create({

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        justifyContent: 'center',
        alignItems: 'center'
    },

    container: {
        width: '86%',
        height: 500,
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: '#fff',
        paddingHorizontal: '4%',
    },

    header: {
        flexDirection: 'column',
        marginBottom: '4%',
        marginTop: '4%',
    },

    title: {
        paddingTop: 15,
        color: '#000000',
        fontSize: 24,
        fontWeight: 'bold',
        fontFamily: fonts.regular,
        textAlign: 'center',
    },

    description: {
        paddingTop: 7,
        color: '#979393ff',
        fontSize: 16,
        fontWeight: 'thin',
        fontFamily: fonts.regular,
        textAlign: 'center',
    },

    greenContainer: {
        width: '95%',
        height: 160,
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: '#D8F3DC',
        paddingHorizontal: '4%',
        alignSelf: 'center',

    },

    foodName: {
        paddingTop: 10,
        color: '#000000',
        fontSize: 20,
        fontWeight: 'bold',
        fontFamily: fonts.regular,
        textAlign: 'center',
    },

    info: {
        paddingTop: 7,
        color: '#1B4332',
        fontSize: 12,
        fontWeight: 'thin',
        fontFamily: fonts.regular,
        alignSelf: 'baseline'
    },

    cancelButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderColor: '#E6E6E6',
        borderWidth: 1,
    },

    addButton: {
        backgroundColor: '#10b981',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
    },

    addButtonDisabled: {
        opacity: 0.6,
    },

    footer: {
        flexDirection: 'row',
        marginBottom: '4%',
        marginTop: 25,
        alignSelf: 'center',
        gap: 20,
    },

    macros: {
        paddingTop: 15,
        paddingLeft: 15,
        color: '#000000',
        fontSize: 15,
        fontWeight: 'bold',
        fontFamily: fonts.regular,
        textAlign: 'left',
    },

    macrosGramas: {
        paddingTop: 15,
        paddingLeft: 15,
        color: '#707070',
        fontSize: 13,
        fontWeight: 'light',
        fontFamily: fonts.regular,
        textAlign: 'left',
        marginRight: '12%',
    },

    barraFundo: {
        marginTop: 5,
        marginLeft: 15,
        width: '84%',
        height: 3,
        borderRadius: 20,
        backgroundColor: '#C6C6C6',
    },

    porcentagemMacro: {
        width: '100%',
        height: '100%',
        borderRadius: 20,
    },

    linha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 5,
    },

    gramatura: {
        marginTop: 10,
        width: '48%',
        height: 50,
        borderRadius: 10,
        backgroundColor: '#ffffff',
        borderColor: '#E6E6E6',
        borderWidth: 1,
        alignContent: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        textAlign: 'right',

    },

    button: {
        width: 20,
        height: 15,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },

    buttonPressed: {
        backgroundColor: '#eee',
    },

});

