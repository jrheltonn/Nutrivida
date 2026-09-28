import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { webPointer } from '../utils/plataforma';

export default function BarraLateral() {
  return (
    <View style={styles.sidebar}>
      <View style={styles.sidebarTop}>
        <TouchableOpacity style={[styles.logoBox, webPointer]}>
          <MaterialCommunityIcons name="leaf" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={webPointer}>
          <Feather name="grid" size={20} color="#9ca3af" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.activeIconContainer, webPointer]}>
          <Feather name="calendar" size={20} color="#10b981" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={webPointer}>
          <MaterialCommunityIcons name="silverware-fork-knife" size={20} color="#9ca3af" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={webPointer}>
          <Feather name="message-square" size={20} color="#9ca3af" style={styles.icon} />
        </TouchableOpacity>
      </View>
      <View style={styles.sidebarBottom}>
        <TouchableOpacity style={webPointer}>
          <Feather name="settings" size={20} color="#9ca3af" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={webPointer}>
          <Feather name="log-out" size={20} color="#9ca3af" style={styles.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 70,
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#f3f4f6',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  sidebarTop: { alignItems: 'center', gap: 20 },
  sidebarBottom: { alignItems: 'center', gap: 20 },
  logoBox: { backgroundColor: '#10b981', padding: 8, borderRadius: 8, marginBottom: 10 },
  icon: { marginVertical: 10 },
  activeIconContainer: { backgroundColor: '#ecfdf5', padding: 8, borderRadius: 8 },
});