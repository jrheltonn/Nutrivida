import React, { useState } from 'react';
import ReactDatePicker, { registerLocale, type DatePickerProps } from 'react-datepicker';
import { ptBR } from 'date-fns/locale/pt-BR';
import { 
  Modal, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView 
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { webPointer } from '../../../utils/plataforma';
import 'react-datepicker/dist/react-datepicker.css';
import './ModalNovaConsulta.css';

registerLocale('pt-BR', ptBR);

const DatePickerCompativel = ReactDatePicker as unknown as React.ComponentType<DatePickerProps>;

function obterHojeEmBrasilia(): Date {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const obter = (tipo: string) => partes.find((parte) => parte.type === tipo)?.value;
  return new Date(Number(obter('year')), Number(obter('month')) - 1, Number(obter('day')));
}

interface ModalNovaConsultaProps {
  visible: boolean;
  onClose: () => void;
  consultaInicial?: {
    paciente: string;
    dataIso?: string;
    horarioInicio?: string;
  } | null;
  onSalvar: (dados: {
    paciente: string;
    data: string;
    horarioInicio: string;
    horarioFim: string;
  }) => Promise<void>;
}

export default function ModalNovaConsulta({ visible, onClose, consultaInicial, onSalvar }: ModalNovaConsultaProps) {
  const hoje = obterHojeEmBrasilia();
  const [nome, setNome] = useState(() => consultaInicial?.paciente ?? '');
  const [data, setData] = useState<Date | null>(() => {
    if (!consultaInicial?.dataIso) return null;
    const [ano, mes, dia] = consultaInicial.dataIso.split('-').map(Number);
    return new Date(ano, mes - 1, dia);
  });
  const [horario, setHorario] = useState<Date | null>(() => {
    const horarioInicial = new Date();
    if (consultaInicial?.horarioInicio) {
      const [hora, minuto] = consultaInicial.horarioInicio.split(':').map(Number);
      horarioInicial.setHours(hora, minuto, 0, 0);
    } else {
      horarioInicial.setHours(9, 0, 0, 0);
    }
    return horarioInicial;
  });
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const handleSalvar = async () => {
    if (!nome.trim() || !data || !horario) {
      setErro('Preencha o nome, a data e o horário da consulta.');
      return;
    }

    const dataConsulta = new Date(data);
    const hora = horario.getHours();
    const minuto = horario.getMinutes();
    if (hora > 23 || minuto > 59) {
      setErro('A data ou o horário informado não é válido.');
      return;
    }

    const ano = dataConsulta.getFullYear();
    const mes = String(dataConsulta.getMonth() + 1).padStart(2, '0');
    const dia = String(dataConsulta.getDate()).padStart(2, '0');
    const dataIso = `${ano}-${mes}-${dia}`;
    const hojeIso = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
    if (
      consultaInicial &&
      dataIso < hojeIso &&
      dataIso !== consultaInicial.dataIso
    ) {
      setErro('Não é possível alterar a consulta para uma data anterior a hoje.');
      return;
    }

    const horarioInicio = `${String(hora).padStart(2, '0')}:${String(minuto).padStart(2, '0')}`;

    const termino = hora * 60 + minuto + 60;
    const horarioFim = `${String(Math.floor(termino / 60) % 24).padStart(2, '0')}:${String(termino % 60).padStart(2, '0')}`;

    setSalvando(true);
    setErro(null);
    try {
      await onSalvar({
        paciente: nome.trim(),
        data: dataIso,
        horarioInicio,
        horarioFim,
      });
      onClose();
    } catch (erroSalvamento) {
      setErro(erroSalvamento instanceof Error ? erroSalvamento.message : 'Não foi possível salvar a consulta.');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          {/* Cabeçalho */}
          <View style={styles.header}>
            <Text style={styles.title}>
              {consultaInicial ? 'Editar Consulta' : 'Agendar Nova Consulta'}
            </Text>
            <TouchableOpacity onPress={onClose} style={webPointer}>
              <Feather name="x" size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>

          <View
            nativeID="consulta-datepicker-portal"
            style={styles.datepickerPortal}
          />

          <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Nome Completo do Paciente *</Text>
              <TextInput
                style={[styles.input, consultaInicial && styles.inputDisabled]}
                placeholder="Ex: Maria Silva"
                value={nome}
                onChangeText={setNome}
                editable={!consultaInicial}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.fieldGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.label}>Data *</Text>
                <DatePickerCompativel
                  selected={data}
                  onChange={(novaData: Date | null) => setData(novaData)}
                  minDate={consultaInicial ? hoje : undefined}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="DD/MM/AAAA"
                  locale="pt-BR"
                  calendarStartDay={0}
                  popperPlacement="top-start"
                  popperProps={{ strategy: 'fixed' }}
                  portalId="consulta-datepicker-portal"
                  className="consulta-datepicker-input"
                  calendarClassName="consulta-datepicker-calendar"
                  wrapperClassName="consulta-datepicker-wrapper"
                />
              </View>

              <View style={[styles.fieldGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.label}>Horário *</Text>
                <DatePickerCompativel
                  selected={horario}
                  onChange={(novoHorario: Date | null) => setHorario(novoHorario)}
                  showTimeSelect
                  showTimeSelectOnly
                  timeIntervals={15}
                  timeCaption="Horário"
                  dateFormat="HH:mm"
                  placeholderText="09:00"
                  popperPlacement="bottom-start"
                  popperProps={{ strategy: 'fixed' }}
                  portalId="consulta-datepicker-portal"
                  className="consulta-datepicker-input"
                  calendarClassName="consulta-datepicker-calendar"
                  wrapperClassName="consulta-datepicker-wrapper"
                />
              </View>
            </View>

            {erro ? <Text style={styles.error}>{erro}</Text> : null}
          </ScrollView>

          {/* Rodapé com botões */}
          <View style={styles.footer}>
            <TouchableOpacity 
              style={[styles.cancelButton, webPointer]} 
              onPress={onClose}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.saveButton, webPointer, salvando && styles.saveButtonDisabled]} 
              onPress={handleSalvar}
              disabled={salvando}
            >
              <Text style={styles.saveText}>
                {salvando ? 'Salvando...' : consultaInicial ? 'Salvar Alterações' : 'Salvar Consulta'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 520,
    maxHeight: '90%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  datepickerPortal: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    zIndex: 10000,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  formContainer: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#10b981',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 12,
    marginBottom: 8,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1f2937',
    backgroundColor: '#f9fafb',
  },
  inputDisabled: {
    color: '#6b7280',
  },
  textArea: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
  },
  toggleButtonActive: {
    borderColor: '#10b981',
    backgroundColor: '#ecfdf5',
  },
  toggleText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '500',
  },
  toggleTextActive: {
    color: '#059669',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  cancelButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  cancelText: {
    color: '#4b5563',
    fontWeight: '600',
    fontSize: 14,
  },
  saveButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#10b981',
  },
  saveText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  error: {
    color: '#b91c1c',
    fontSize: 13,
    marginBottom: 12,
  },
});