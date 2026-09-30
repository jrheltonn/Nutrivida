import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

import BarraLateral from '../../../components/web/BarraLateral';
import GradeCalendario from '../../../components/web/GradeCalendario';
import ModalNovaConsulta from '../../../components/web/Modal/ModalNovaConsulta';
import ModalDetalhesConsulta, { Consulta } from '../../../components/web/Modal/ModalDetalhesConsulta';
import { webPointer } from '../../../utils/plataforma';

export default function TelaAgendaSemanal() {
  const [isModalNovaVisible, setModalNovaVisible] = useState<boolean>(false);
  const [consultaSelecionada, setConsultaSelecionada] = useState<Consulta | null>(null);

  return (
    <View style={styles.container}>
      <BarraLateral />

      <View style={styles.mainContent}>
        <View style={styles.header}>
          <View>
            <Text style={styles.pageTitle}>Agenda Semanal</Text>
            <Text style={styles.pageSubtitle}>Maio de 2026 • Visão Geral de Consultas</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.button, webPointer]} 
            onPress={() => setModalNovaVisible(true)}
          >
            <Feather name="plus" size={16} color="white" />
            <Text style={styles.buttonText}>Nova Consulta</Text>
          </TouchableOpacity>
        </View>

        <GradeCalendario 
          onAoSelecionarConsulta={(consulta: Consulta) => setConsultaSelecionada(consulta)} 
        />
      </View>

      {/* Modal para criar nova consulta */}
      <ModalNovaConsulta 
        visible={isModalNovaVisible} 
        onClose={() => setModalNovaVisible(false)} 
      />

      {/* Modal para ver os detalhes da consulta existente */}
      <ModalDetalhesConsulta 
        visible={!!consultaSelecionada} 
        consulta={consultaSelecionada} 
        onClose={() => setConsultaSelecionada(null)} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    width: '100%', 
    flexDirection: 'row', 
    backgroundColor: '#f9fafb' 
  },
  mainContent: { 
    flex: 1, 
    padding: 30 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    marginBottom: 30 
  },
  pageTitle: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    color: '#1f2937' 
  },
  pageSubtitle: { 
    fontSize: 14, 
    color: '#9ca3af', 
    marginTop: 4 
  },
  button: { 
    backgroundColor: '#10b981', 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 6, 
    gap: 8 
  },
  buttonText: { 
    color: 'white', 
    fontWeight: '600', 
    fontSize: 14 
  },
});