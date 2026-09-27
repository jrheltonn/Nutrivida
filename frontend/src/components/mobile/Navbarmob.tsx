import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";

type Props = {
    activeTab: string;
}

export default function Navabar({ activeTab = "Diario" }: Props) {
    const router = useRouter();

    const paginas = [
    {
      name: "Home",
      icon: "home-outline",
      activeIcon: "home",
      route: "/paciente/home",
    },
    {
      name: "Diario",
      icon: "restaurant-outline",
      activeIcon: "restaurant",
      route: "/paciente/diario",
    },
    {
      name: "Plano",
      icon: "document-text-outline",
      activeIcon: "document-text",
      route: "/paciente/plano",
    },
    {
      name: "Mensagens",
      icon: "chatbox-ellipses-outline",
      activeIcon: "chatbox-ellipses",
      route: "/paciente/mensagens",
    },
  ];

  return (
    <View style={styles.container}>
      {paginas.map((item) => {
        const isActive = activeTab === item.name;
        const color = isActive ? "#2D6A4F" : "#77848C";

        return (
          <TouchableOpacity
            key={item.name}
            style={styles.tabItem}
            activeOpacity={0.7}
            onPress={() => router.push(item.route as any)}
          >
            <Ionicons
              name={(isActive ? item.activeIcon : item.icon) as any}
              size={22}
              color={color}
            />
            <Text style={[styles.label, { color }]}>{item.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 11,
    marginTop: 3,
  },
});





