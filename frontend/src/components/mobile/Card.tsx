import { View, Text, StyleSheet } from 'react-native';
import { Image, ImageSource } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';

type CardProps = {
  protein: number;
  carbs: number;
  lipids: number;
  time: string;
  kcal: number;
  meal: string;
  icon: ImageSource;
};

export default function Card({
  protein,
  lipids,
  carbs,
  time,
  meal,
  kcal,
  icon,
}: CardProps) {
  return (
    <View style={styles.card}>
      {/* Círculo com ícone */}
      <View style={styles.iconContainer}>
        <Image source={icon} style={styles.icon} contentFit="contain" />
      </View>

      {/* Bloco de texto com informações */}
      <View style={styles.infoContainer}>
        <Text style={styles.mealTitle}>{meal}</Text>
        <Text style={styles.kcalText}>{kcal.toLocaleString("pt-BR")} kcal</Text>
        <Text style={styles.timeText}>{time}</Text>
      </View>

      {/* Bloco de texto menor (Macros) */}
      <View style={styles.macrosContainer}>
        <Text style={styles.macroText}>P-{protein}g </Text>
        <Text style={styles.macroText}>C-{carbs}g </Text>
        <Text style={styles.macroText}>L-{lipids}g </Text>
      </View>

      {/* + e seta */}
      <View style={styles.actionsContainer}>
        <View style={styles.addCircle}>
          <Ionicons name='add' size={18} color={'#2D3139'} />
        </View>
        <View style={styles.chevronIcon}>
          <Ionicons name='chevron-down' size={20} color={'#717680'} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#414346',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginTop:10,
    position: 'relative',
    width:'80%',
    left: 20
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F5EFEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  icon: {
    width: 28,
    height: 28,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  mealTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  kcalText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 13,
    color: '#6B7280',
  },
  macrosContainer: {
    flexDirection: 'row',
    position: 'absolute',
    left: 120, 
    bottom: 12,
  },
  macroText: {
    fontSize: 12,
    color: '#8E8E93',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#D8F3DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevronIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});