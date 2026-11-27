import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { DiaDietaApi } from "@/services/dietas";
import type { AlimentoBanco } from "@/services/alimentos";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import React, { useState } from 'react';
import CardRefeicao from "./CardRefeicao";

interface PlanoDiaProps {
  diaSemana: string;
  dia?: DiaDietaApi;
  alimentos: Map<number, AlimentoBanco>;
}

export default function PlanoDia({ diaSemana, dia, alimentos }: PlanoDiaProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
       
        <View style={styles.containerDia}>
          
          <View style={[
            styles.caixaDia,
            expanded && styles.caixaDiaExpandida
          ]}>
            <Text style={styles.textSemana}>
              {diaSemana}
            </Text>
            
            <Pressable 
              style={styles.containerBotao}
              onPress={() => setExpanded(!expanded)}
              >
                <Ionicons 
                  name={expanded ? "chevron-down-outline" : "chevron-forward"}
                  size={20}
                  color="#333"
                />

            </Pressable>
          </View>

          {expanded && (
            <View style={styles.expandedBox}>
              {dia && dia.refeicoes.length > 0 ? (
                dia.refeicoes.map((refeicao) => (
                  <CardRefeicao
                    key={refeicao.id}
                    refeicao={refeicao}
                    alimentos={alimentos}
                  />
                ))
              ) : (
                <Text style={styles.textVazio}>Nenhuma refeição neste dia.</Text>
              )}
            </View>
          )}
        
        </View>
      

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
  },

  containerDia: {
    borderColor: "#686363",
    borderWidth: 1.8,
    borderRadius: 18,
    paddingTop: 10
    
  },

  caixaDia: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingBottom: 8,
  },

  caixaDiaExpandida: {
    borderBottomColor: "#d1d1d1",
    borderBottomWidth: 1.8,
  },

  textSemana: {
    color: "#6B7280",
    fontSize: 18,
    fontWeight: 'regular'
  },

  containerBotao: {
    backgroundColor: '#D8F3DC',
    borderRadius: 20,
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center'
  },

  textVazio: {
    color: "#6B7280",
    textAlign: "center",
    paddingVertical: 8,
  },

  expandedBox: {
    backgroundColor: '#ffffffff',
    padding: 0,
    borderRadius: 10,
    width: '100%',
    marginTop: 10,
    marginBottom: 5
  },
});