import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { webPointer } from '../utils/plataforma';

export default function ModalNovaConsulta({ visible, onClose }) {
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
            <Text style={styles.modalTitle}>Agendar Nova Consulta</Text>
            <TouchableOpacity onPress={onClose} style={webPointer}>
              <Feather name="x" size={24} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.inputLabel}>Nome do Paciente/Cliente</Text>
            <TextInput style={styles.input} placeholder="Ex: João da Silva" placeholderTextColor="#9ca3af" />
          </View>

          <View style={styles.formRow}>
            <View style={[styles.formGroup, { flex: 1, marginRight: 15 }]}>
              <Text style={styles.inputLabel}>Data</Text>
              <View style={styles.inputWithIconContainer}>
                <Feather name="calendar" size={16} color="#9ca3af" style={styles.inputIcon} />
                <TextInput style={styles.inputWithIcon} placeholder="15/05/2026" placeholderTextColor="#9ca3af" />
              </View>
            </View>
            
            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={styles.inputLabel}>Horário</Text>
              <View style={styles.inputWithIconContainer}>
                <Feather name="clock" size={16} color="#9ca3af" style={styles.inputIcon} />
                <TextInput style={styles.inputWithIcon} placeholder="09:00" placeholderTextColor="#9ca3af" />
              </View>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.inputLabel}>Tipo de Atendimento</Text>
            <TextInput style={styles.input} placeholder="Ex: Avaliação de Rotina" placeholderTextColor="#9ca3af" />
          </View>

          <View style={styles.modalFooter}>
            <TouchableOpacity style={[styles.cancelButton, webPointer]} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={[styles.confirmModalButton, webPointer]} onPress={onClose}>
              <Text style={styles.confirmModalButtonText}>Confirmar</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: 'white', width: '90%', maxWidth: 500, borderRadius: 12, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
  formGroup: { marginBottom: 16 },
  formRow: { flexDirection: 'row', justifyContent: 'space-between' },
  inputLabel: { fontSize: 14, fontWeight: '500', color: '#374151', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: '#1f2937', backgroundColor: '#f9fafb', outlineStyle: 'none' },
  inputWithIconContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 6, backgroundColor: '#f9fafb', paddingHorizontal: 12 },
  inputIcon: { marginRight: 8 },
  inputWithIcon: { flex: 1, paddingVertical: 10, fontSize: 14, color: '#1f2937', outlineStyle: 'none' },
  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 20, gap: 12 },
  cancelButton: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 6, backgroundColor: 'transparent' },
  cancelButtonText: { color: '#6b7280', fontWeight: '600', fontSize: 14 },
  confirmModalButton: { backgroundColor: '#10b981', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 6 },
  confirmModalButtonText: { color: 'white', fontWeight: '600', fontSize: 14 },
});