import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { webPointer } from '../../../utils/plataforma';

export interface Consulta {
  id: string;
  titulo: string;
  paciente: string;
  horario: string;
  data: string;
  dataIso?: string;
  horarioInicio?: string;
  horarioFim?: string;
  tipo: string;
  observacoes?: string;
  topOffset: number;
  durationHeight: number;
  cor: string;
  coluna: number;
  status?: string;
}

interface ModalDetalhesConsultaProps {
  visible: boolean;
  onClose: () => void;
  consulta: Consulta | null;
  onEditar?: (consulta: Consulta) => void;
}

export default function ModalDetalhesConsulta({ visible, onClose, consulta, onEditar }: ModalDetalhesConsultaProps) {
  if (!consulta) return null;

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <View style={styles.headerTitleGroup}>
              <Text style={styles.modalTitle}>Detalhes da Consulta</Text>
              <View style={[
                styles.statusBadge,
                { backgroundColor: consulta.cor === '#ef4444' ? '#fef2f2' : '#ecfdf5' }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: consulta.cor === '#ef4444' ? '#ef4444' : '#10b981' }
                ]}>
                  {consulta.status || 'Confirmado'}
                </Text>
              </View>
            </View>

            <TouchableOpacity onPress={onClose} style={webPointer}>
              <Feather name="x" size={22} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          <View style={styles.detailsContainer}>
            <View style={styles.detailRow}>
              <Feather name="user" size={18} color="#6b7280" />
              <View style={styles.detailTextGroup}>
                <Text style={styles.detailLabel}>Paciente</Text>
                <Text style={styles.detailValue}>{consulta.paciente}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Feather name="calendar" size={18} color="#6b7280" />
              <View style={styles.detailTextGroup}>
                <Text style={styles.detailLabel}>Data e Horário</Text>
                <Text style={styles.detailValue}>{consulta.data} às {consulta.horario}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Feather name="file-text" size={18} color="#6b7280" />
              <View style={styles.detailTextGroup}>
                <Text style={styles.detailLabel}>Tipo de Atendimento</Text>
                <Text style={styles.detailValue}>{consulta.tipo}</Text>
              </View>
            </View>

            {consulta.observacoes ? (
              <View style={styles.detailRow}>
                <Feather name="align-left" size={18} color="#6b7280" />
                <View style={styles.detailTextGroup}>
                  <Text style={styles.detailLabel}>Observações</Text>
                  <Text style={styles.detailValue}>{consulta.observacoes}</Text>
                </View>
              </View>
            ) : null}
          </View>

          <View style={styles.modalFooter}>
            <TouchableOpacity style={[styles.cancelButton, webPointer]} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Fechar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.editButton, webPointer]}
              onPress={() => consulta && onEditar?.(consulta)}
            >
              <Feather name="edit-2" size={14} color="white" />
              <Text style={styles.editButtonText}>Editar Consulta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: 'white', width: '90%', maxWidth: 460, borderRadius: 12, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitleGroup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: '600' },
  detailsContainer: { gap: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#f3f4f6', paddingVertical: 16, marginBottom: 20 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  detailTextGroup: { flex: 1 },
  detailLabel: { fontSize: 12, color: '#9ca3af', marginBottom: 2 },
  detailValue: { fontSize: 14, fontWeight: '500', color: '#1f2937' },
  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  cancelButton: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 6, backgroundColor: '#f3f4f6' },
  cancelButtonText: { color: '#4b5563', fontWeight: '600', fontSize: 14 },
  editButton: { backgroundColor: '#10b981', flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 6 },
  editButtonText: { color: 'white', fontWeight: '600', fontSize: 14 },
});
