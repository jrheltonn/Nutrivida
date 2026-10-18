import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { webPointer } from '../../../utils/plataforma';
import { Consulta } from '../../../components/web/Modal/ModalDetalhesConsulta';

interface GradeCalendarioProps {
  onAoSelecionarConsulta?: (consulta: Consulta) => void;
}

export default function GradeCalendario({ onAoSelecionarConsulta }: GradeCalendarioProps) {

  // Dados das consultas na agenda
  const consultas: Consulta[] = [
    { id: 1, titulo: 'Consulta - João', paciente: 'João da Silva', horario: '09:00 - 10:00', data: '15/05/2026', tipo: 'Consulta de Rotina', observacoes: 'Primeira consulta de avaliação nutricional.', topOffset: 70, durationHeight: 70, cor: '#10b981', coluna: 0 },
    { id: 2, titulo: 'Consulta - Maria', paciente: 'Maria Oliveira', horario: '14:00 - 15:00', data: '16/05/2026', tipo: 'Retorno', observacoes: 'Acompanhamento do plano alimentar.', topOffset: 420, durationHeight: 70, cor: '#10b981', coluna: 1 },
    { id: 3, titulo: 'Consulta - Ana', paciente: 'Ana Santos', horario: '10:00 - 11:00', data: '17/05/2026', tipo: 'Avaliação Nutricional', observacoes: '', topOffset: 140, durationHeight: 70, cor: '#10b981', coluna: 2 },
    { id: 4, titulo: 'Consulta - Pedro', paciente: 'Pedro Alves', horario: '11:00 - 12:00', data: '18/05/2026', tipo: 'Retorno', observacoes: 'Exame de bioimpedância agendado.', topOffset: 210, durationHeight: 70, cor: '#10b981', coluna: 3 },
    { id: 5, titulo: 'Bloqueado', paciente: 'Indisponível', horario: '09:00 - 10:30', data: '19/05/2026', tipo: 'Bloqueio de Agenda', status: 'Indisponível', observacoes: 'Reunião de equipa / Pessoal.', topOffset: 70, durationHeight: 105, cor: '#ef4444', coluna: 4 },
  ];
  
  const renderCardConsulta = (item: Consulta) => (
    <TouchableOpacity 
      key={item.id}
      style={[
        styles.eventCard, 
        { top: item.topOffset, height: item.durationHeight, backgroundColor: item.cor }, 
        webPointer
      ]}
      onPress={() => onAoSelecionarConsulta && onAoSelecionarConsulta(item)}
    >
      <Text style={styles.eventTitle}>{item.titulo}</Text>
      <View style={styles.eventTimeRow}>
        <Feather name="clock" size={10} color="white" />
        <Text style={styles.eventTimeText}>{item.horario}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    
    <View style={styles.calendarContainer}>
      <View style={styles.daysHeader}>
        <View style={styles.timeLabelSpace}><Text style={styles.gmtText}>GMT-3</Text></View>
        <View style={styles.dayColumnHeader}><Text style={styles.dayName}>Segunda</Text><Text style={styles.dayDate}>15 Mai</Text></View>
        <View style={styles.dayColumnHeader}><Text style={styles.dayName}>Terça</Text><Text style={styles.dayDate}>16 Mai</Text></View>
        <View style={styles.dayColumnHeader}><Text style={styles.dayName}>Quarta</Text><Text style={styles.dayDate}>17 Mai</Text></View>
        <View style={styles.dayColumnHeader}><Text style={styles.dayName}>Quinta</Text><Text style={styles.dayDate}>18 Mai</Text></View>
        <View style={styles.dayColumnHeader}><Text style={styles.dayName}>Sexta</Text><Text style={styles.dayDate}>19 Mai</Text></View>
      </View>

      <ScrollView style={styles.calendarScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.gridBody}>
          <View style={styles.gridBackground}>
            {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'].map((time) => (
              <View key={time} style={styles.gridRow}>
                <View style={styles.timeLabelSpace}><Text style={styles.timeText}>{time}</Text></View>
                <View style={styles.gridLine} />
              </View>
            ))}
          </View>
          
          <View style={styles.eventsOverlay}>
            <View style={styles.timeLabelSpace} />
            {[0, 1, 2, 3, 4].map((columnIndex) => (
              <View key={columnIndex} style={styles.dayEventColumn}>
                {consultas
                  .filter((c) => c.coluna === columnIndex)
                  .map((consulta) => renderCardConsulta(consulta))}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  calendarContainer: { flex: 1, backgroundColor: 'white', borderRadius: 8, borderWidth: 1, borderColor: '#f3f4f6', overflow: 'hidden' },
  daysHeader: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#f3f4f6', paddingVertical: 15 },
  dayColumnHeader: { flex: 1, alignItems: 'center', borderLeftWidth: 1, borderLeftColor: '#f9fafb' },
  dayName: { fontWeight: '600', color: '#1f2937', fontSize: 14 },
  dayDate: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  gmtText: { fontSize: 12, color: '#9ca3af', fontWeight: '600' },
  calendarScroll: { flex: 1 },
  gridBody: { position: 'relative', height: 800 },
  gridBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridRow: { height: 70, flexDirection: 'row' },
  timeLabelSpace: { width: 60, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 10 },
  timeText: { fontSize: 12, color: '#9ca3af' },
  gridLine: { flex: 1, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  eventsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
  },
  dayEventColumn: { flex: 1, position: 'relative' },
  eventCard: { position: 'absolute', left: 4, right: 4, borderRadius: 6, padding: 8, zIndex: 10 },
  eventTitle: { color: 'white', fontWeight: 'bold', fontSize: 12, marginBottom: 4 },
  eventTimeRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  eventTimeText: { color: 'white', fontSize: 11 },
});