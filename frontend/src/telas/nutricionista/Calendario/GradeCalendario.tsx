import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { webPointer } from '../../../utils/plataforma';
import { Consulta } from '../../../components/web/Modal/ModalDetalhesConsulta';

interface GradeCalendarioProps {
  consultas: ConsultaApi[];
  onAoSelecionarConsulta?: (consulta: Consulta) => void;
}

export interface ConsultaApi {
  id: string;
  paciente: string;
  nutricionista: string;
  data: string;
  status: string;
}

const nomesDias = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];

export default function GradeCalendario({ consultas, onAoSelecionarConsulta }: GradeCalendarioProps) {
  const segundaFeira = new Date();
  segundaFeira.setHours(0, 0, 0, 0);
  segundaFeira.setDate(segundaFeira.getDate() - ((segundaFeira.getDay() + 6) % 7));

  const dias = nomesDias.map((nome, coluna) => {
    const data = new Date(segundaFeira);
    data.setDate(segundaFeira.getDate() + coluna);
    return { nome, data };
  });

  const consultasDaSemana: Consulta[] = consultas.flatMap((consulta) => {
    const data = new Date(consulta.data);
    if (Number.isNaN(data.getTime())) return [];

    const coluna = (data.getDay() + 6) % 7;
    const diaVisivel = dias[coluna];
    const mesmaData = diaVisivel &&
      data.getFullYear() === diaVisivel.data.getFullYear() &&
      data.getMonth() === diaVisivel.data.getMonth() &&
      data.getDate() === diaVisivel.data.getDate();
    const minutosDoDia = data.getHours() * 60 + data.getMinutes();

    if (!mesmaData || minutosDoDia < 8 * 60 || minutosDoDia >= 19 * 60) return [];

    const horarioInicio = `${String(data.getHours()).padStart(2, '0')}:${String(data.getMinutes()).padStart(2, '0')}`;
    const horarioFim = new Date(data.getTime() + 60 * 60 * 1000);
    const horarioFinal = `${String(horarioFim.getHours()).padStart(2, '0')}:${String(horarioFim.getMinutes()).padStart(2, '0')}`;

    return [{
      id: consulta.id,
      titulo: `Consulta - ${consulta.paciente}`,
      paciente: consulta.paciente,
      horario: `${horarioInicio} - ${horarioFinal}`,
      data: data.toLocaleDateString('pt-BR'),
      tipo: 'Consulta',
      status: consulta.status,
      topOffset: ((minutosDoDia - 8 * 60) * 70) / 60,
      durationHeight: 70,
      cor: consulta.status.toLowerCase() === 'indisponível' ? '#ef4444' : '#10b981',
      coluna,
    }];
  });
  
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
        {dias.map(({ nome, data }) => (
          <View key={nome} style={styles.dayColumnHeader}>
            <Text style={styles.dayName}>{nome}</Text>
            <Text style={styles.dayDate}>{data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</Text>
          </View>
        ))}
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
                {consultasDaSemana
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