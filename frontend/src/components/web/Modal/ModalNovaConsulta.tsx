import React, { useState } from 'react';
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

interface ModalNovaConsultaProps {
  visible: boolean;
  onClose: () => void;
}

export default function ModalNovaConsulta({ visible, onClose }: ModalNovaConsultaProps) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('09:00');
  const [duracao, setDuracao] = useState('60 min');
  const [tipoConsulta, setTipoConsulta] = useState('Primeira Consulta');
  const [modalidade, setModalidade] = useState<'Presencial' | 'Online'>('Presencial');
  const [valor, setValor] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const handleSalvar = () => {
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          {/* Cabeçalho */}
          <View style={styles.header}>
            <Text style={styles.title}>Agendar Nova Consulta</Text>
            <TouchableOpacity onPress={onClose} style={webPointer}>
              <Feather name="x" size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
            {/* Informações do Paciente */}
            <Text style={styles.sectionTitle}>Informações do Paciente</Text>
            
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Nome Completo do Paciente *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Maria Silva"
                value={nome}
                onChangeText={setNome}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Telefone / WhatsApp</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: (11) 98765-4321"
                keyboardType="phone-pad"
                value={telefone}
                onChangeText={setTelefone}
              />
            </View>

            {/* Detalhes do Agendamento */}
            <Text style={styles.sectionTitle}>Detalhes do Agendamento</Text>

            <View style={styles.row}>
              <View style={[styles.fieldGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.label}>Data *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="DD/MM/AAAA"
                  value={data}
                  onChangeText={setData}
                />
              </View>

              <View style={[styles.fieldGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.label}>Horário *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="09:00"
                  value={horario}
                  onChangeText={setHorario}
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.fieldGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.label}>Tipo de Consulta</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Primeira Consulta"
                  value={tipoConsulta}
                  onChangeText={setTipoConsulta}
                />
              </View>

              <View style={[styles.fieldGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.label}>Duração</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: 50 min"
                  value={duracao}
                  onChangeText={setDuracao}
                />
              </View>
            </View>

            {/* Modalidade */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Modalidade</Text>
              <View style={styles.toggleRow}>
                <TouchableOpacity
                  style={[
                    styles.toggleButton,
                    modalidade === 'Presencial' && styles.toggleButtonActive,
                    webPointer
                  ]}
                  onPress={() => setModalidade('Presencial')}
                >
                  <Feather 
                    name="user" 
                    size={16} 
                    color={modalidade === 'Presencial' ? '#10b981' : '#6b7280'} 
                  />
                  <Text style={[
                    styles.toggleText, 
                    modalidade === 'Presencial' && styles.toggleTextActive
                  ]}>
                    Presencial
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.toggleButton,
                    modalidade === 'Online' && styles.toggleButtonActive,
                    webPointer
                  ]}
                  onPress={() => setModalidade('Online')}
                >
                  <Feather 
                    name="video" 
                    size={16} 
                    color={modalidade === 'Online' ? '#10b981' : '#6b7280'} 
                  />
                  <Text style={[
                    styles.toggleText, 
                    modalidade === 'Online' && styles.toggleTextActive
                  ]}>
                    Online (Teleconsulta)
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Financeiro e Observações */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Valor da Consulta (R$)</Text>
              <TextInput
                style={styles.input}
                placeholder="R$ 200,00"
                keyboardType="numeric"
                value={valor}
                onChangeText={setValor}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Observações / Anotações Prévias</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Ex: Paciente relatou alergia a lactose. Trazer exames recentes."
                multiline
                numberOfLines={3}
                value={observacoes}
                onChangeText={setObservacoes}
              />
            </View>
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
              style={[styles.saveButton, webPointer]} 
              onPress={handleSalvar}
            >
              <Text style={styles.saveText}>Salvar Consulta</Text>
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
});