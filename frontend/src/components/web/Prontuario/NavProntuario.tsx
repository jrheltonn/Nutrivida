import { View, Text, TouchableOpacity } from "react-native";

type Tab = "Diário e Evolução" | "Gastos Energéticos" | "Metas Nutricionais" | "Anotações Privadas" | "Documentos";

type NavProntuarioProps = {
    activeTab: Tab;
    onTabChange: (tab: Tab) => void;
};

export function NavProntuario({
    activeTab,
    onTabChange,
}: NavProntuarioProps) {
    const tabs: Tab[] = [
        "Diário e Evolução",
        "Gastos Energéticos",
        "Metas Nutricionais",
        "Anotações Privadas",
        "Documentos"
    ];

    return (
        <View
            style={{
                flexDirection: "row",
                gap: 16,
                borderBottomWidth: 1,
                borderBottomColor: "#E5E7EB",
                marginLeft: 20
            }}
        >
            {tabs.map((tab) => {
                const isActive = activeTab === tab;

                return (
                    <TouchableOpacity
                        key={tab}
                        onPress={() => onTabChange(tab)}
                        style={{
                            paddingVertical: 12,
                            paddingHorizontal: 8,
                            borderBottomWidth: 2,
                            borderBottomColor: isActive
                                ? "#10B981"
                                : "transparent",
                        }}
                    >
                        <Text
                            style={{
                                color: isActive
                                    ? "#10B981"
                                    : "#6B7280",
                                fontWeight: isActive
                                    ? "bold"
                                    : "normal",
                            }}
                        >
                            {tab}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}