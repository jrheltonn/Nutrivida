import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { webPointer } from '../../../../src/utils/plataforma';

export default function BarraLateral() {
  return (
    <View style={styles.sidebarContainer}>
      {/* Topo - Logótipo de Folha */}
      <View style={styles.topSection}>
        <TouchableOpacity style={[styles.logoBadge, webPointer]}>
          <MaterialCommunityIcons name="leaf" size={24} color="white" />
        </TouchableOpacity>

        {/* Menu de Navegação Superior */}
        <View style={styles.navGroup}>
          <TouchableOpacity style={[styles.iconButton, webPointer]}>
            <MaterialCommunityIcons name="grid-large" size={22} color="#6b7280" />
          </TouchableOpacity>

          {/* Item Ativo (Agenda) */}
          <TouchableOpacity style={[styles.iconButton, styles.activeIconButton, webPointer]}>
            <Feather name="calendar" size={20} color="#10b981" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.iconButton, webPointer]}>
            <MaterialCommunityIcons name="silverware-fork-knife" size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.iconButton, webPointer]}>
            <Feather name="message-square" size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Menu Inferior - Definições e Sair */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={[styles.iconButton, webPointer]}>
          <Feather name="settings" size={20} color="#6b7280" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.iconButton, webPointer]}>
          <Feather name="log-out" size={20} color="#6b7280" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebarContainer: {
    width: 70,
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#f3f4f6',
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topSection: {
    alignItems: 'center',
    width: '100%',
    gap: 30,
  },
  logoBadge: {
    width: 44,
    height: 44,
    backgroundColor: '#10b981',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navGroup: {
    alignItems: 'center',
    gap: 16,
    width: '100%',
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconButton: {
    backgroundColor: '#e6f4ea',
  },
  bottomSection: {
    alignItems: 'center',
    gap: 16,
    width: '100%',
  },
});