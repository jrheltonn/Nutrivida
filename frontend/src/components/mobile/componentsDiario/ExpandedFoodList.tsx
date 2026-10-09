import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export type FoodList = {
  nome: string;
  porcao: string;
  kcal: number;
  proteina: number;
  carbs: number;
  gordura: number;
};

type ExpandedFoodListProps = {
  itensRegistrados: FoodList[];
  onEditItem?: (index: number) => void;
  onDeleteItem?: (index: number) => void;
};

export default function ExpandedFoodList({
  itensRegistrados,
  onEditItem,
  onDeleteItem,
}: ExpandedFoodListProps) {
  return (
    <View style={styles.expandedContainer}>
      {itensRegistrados.length > 0 ? (
        itensRegistrados.map((item, index) => (
          <View key={index} style={styles.foodItemRow}>
            <View style={styles.foodItemInfo}>
              <Text style={styles.foodItemName}>{item.nome}</Text>
              <Text style={styles.foodItemDetails}>
                {item.porcao} • {item.kcal}kcal
              </Text>
              <Text style={styles.foodItemMacros}>
                P-{item.proteina}g  C-{item.carbs}g  L-{item.gordura}g
              </Text>
            </View>
            <View style={styles.foodItemActions}>
              <TouchableOpacity onPress={() => onEditItem?.(index)}>
                <Ionicons name="pencil" size={16} color="#666666" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onDeleteItem?.(index)}>
                <Ionicons name="trash" size={16} color="#666666" />
              </TouchableOpacity>
            </View>
          </View>
        ))
      ) : (
        <Text style={styles.emptyText}>Nenhum alimento registado nesta refeição.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  expandedContainer: {
    backgroundColor: '#FFFF',
    borderWidth: 0,
    borderColor: '#646668',
    borderTopWidth: 1,
    paddingHorizontal: 12,
    paddingBottom: 12,
    marginTop: -4, 
  },
  foodItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 8, 
  },
  foodItemInfo: {
    flex: 1,
  },
  foodItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  foodItemDetails: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  foodItemMacros: {
    fontSize: 10,
    color: '#888',
    marginTop: 2,
  },
  foodItemActions: {
    flexDirection: 'row',
    gap: 12,
  },
  emptyText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});