import { View, Text, StyleSheet } from "react-native";
import React, { useState } from "react";
import { WeekItem } from "./weekItem";

type DiaDaSemana =
  | "Segunda"
  | "Terça"
  | "Quarta"
  | "Quinta"
  | "Sexta"
  | "Sábado"
  | "Domingo";

type Props = {
  ativo: DiaDaSemana;
  setAtivo: React.Dispatch<React.SetStateAction<DiaDaSemana>>;
};
export function SeletorSemana() {
  const [diasAtivos, setDiasAtivos] = useState<DiaDaSemana[]>([]);
  return (
    <View style={styles.container}>
      <WeekItem
        diaDaSemana="S"
        ativo={diasAtivos.includes("Segunda")}
        onPress={() => {
          setDiasAtivos((diasAnteriores) => {
            if (diasAnteriores.includes("Segunda")) {
              return diasAnteriores.filter((dia) => dia !== "Segunda");
            }

            return [...diasAnteriores, "Segunda"];
          });
        }}
      />
      <WeekItem
        diaDaSemana="T"
        ativo={diasAtivos.includes("Terça")}
        onPress={() => {
          setDiasAtivos((diasAnteriores) => {
            if (diasAnteriores.includes("Terça")) {
              return diasAnteriores.filter((dia) => dia !== "Terça");
            }

            return [...diasAnteriores, "Terça"];
          });
        }}
      />
      <WeekItem
        diaDaSemana="Q"
        ativo={diasAtivos.includes("Quarta")}
        onPress={() => {
          setDiasAtivos((diasAnteriores) => {
            if (diasAnteriores.includes("Quarta")) {
              return diasAnteriores.filter((dia) => dia !== "Quarta");
            }

            return [...diasAnteriores, "Quarta"];
          });
        }}
      />
      <WeekItem
        diaDaSemana="Q"
        ativo={diasAtivos.includes("Quinta")}
        onPress={() => {
          setDiasAtivos((diasAnteriores) => {
            if (diasAnteriores.includes("Quinta")) {
              return diasAnteriores.filter((dia) => dia !== "Quinta");
            }

            return [...diasAnteriores, "Quinta"];
          });
        }}
      />
      <WeekItem
        diaDaSemana="S"
        ativo={diasAtivos.includes("Sexta")}
        onPress={() => {
          setDiasAtivos((diasAnteriores) => {
            if (diasAnteriores.includes("Sexta")) {
              return diasAnteriores.filter((dia) => dia !== "Sexta");
            }

            return [...diasAnteriores, "Sexta"];
          });
        }}
      />
      <WeekItem
        diaDaSemana="S"
        ativo={diasAtivos.includes("Sábado")}
        onPress={() => {
          setDiasAtivos((diasAnteriores) => {
            if (diasAnteriores.includes("Sábado")) {
              return diasAnteriores.filter((dia) => dia !== "Sábado");
            }

            return [...diasAnteriores, "Sábado"];
          });
        }}
      />
      <WeekItem
        diaDaSemana="D"
        ativo={diasAtivos.includes("Domingo")}
        onPress={() => {
          setDiasAtivos((diasAnteriores) => {
            if (diasAnteriores.includes("Domingo")) {
              return diasAnteriores.filter((dia) => dia !== "Domingo");
            }

            return [...diasAnteriores, "Domingo"];
          });
        }}
      />
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    gap: 10,
    flexDirection: "row",
    marginTop: 20,
  },
});
