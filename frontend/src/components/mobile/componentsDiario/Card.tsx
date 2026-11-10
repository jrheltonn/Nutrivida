import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { Image, ImageSource } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from "expo-router";
import ExpandedFoodList, { FoodList } from './ExpandedFoodList';
import type { TipoRefeicao } from '@/services/consumo';



type CardProps = {
  protein: number;
  carbs: number;
  lipids: number;
  time: string;
  kcal: number;
  meal: string;
  icon: ImageSource;
  refeicao: TipoRefeicao;
  itensRegistrados?: FoodList[];
  onDeleteItem?: (index: number) => void;
};

export default function Card({
  protein,
  lipids,
  carbs,
  time,
  meal,
  kcal,
  icon,
  refeicao,
  itensRegistrados = [],
  onDeleteItem,
}: CardProps) {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => setIsExpanded((expanded) => !expanded);

  return (
  <View style={styles.cardBox}>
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
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/paciente/BuscaDeAlimentos",
              params: { refeicao },
            })
          }
        >
          <View style={styles.addCircle}>
            <Ionicons name='add' size={18} color={'#2D3139'} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleExpand} style={styles.chevronIcon} accessibilityLabel='Expandir card'>

          <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={20} color={'#717680'} />

        </TouchableOpacity>

      </View>
      </View>

      {isExpanded && (<ExpandedFoodList
        itensRegistrados={itensRegistrados}
        onEditItem={(index) => console.log('Editar item', index)}
        onDeleteItem={onDeleteItem}
      />)}

    </View >

  );
}

const styles = StyleSheet.create({
  cardBox:{
    width: '80%',
    left: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#414346',
    borderRadius: 24,
    overflow: 'hidden',
    minWidth: '80%',
    

  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 10,
    position: 'relative',
  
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