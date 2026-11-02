import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import React, { useState } from "react";
import type { ConfiguracaoDieta, PlanoSemanal } from "@/types/planoAlimentar";
//--------------------------------------------------CRIANDO TIPOS-------------------------------------------------------------------
// Define o que o componente vai receber
type Props = {
  planoSemanal: ConfiguracaoDieta;
  onSelecionarCombinacao: (config: PlanoSemanal) => void;
};


const PlanoSemanalMock: Props = {
  planoSemanal: {
    paciente_id: 1,
    configuracoes: [
      {
        id: "plano-1",
        dias: ["Segunda", "Quarta", "Sexta"],
        refeicoes: {
          cafe_da_manha: {
            horario: "07:00",
            alimentos: [
              {
                id: 1,
                nome: "Pão integral",
                quantidade: 2,
                substitutos: [
                  {
                    id: 2,
                    nome: "Tapioca",
                    quantidade: 1,
                  },
                  {
                    id: 3,
                    nome: "Cuscuz",
                    quantidade: 100,
                  },
                ],
              },
              {
                id: 4,
                nome: "Ovo mexido",
                quantidade: 2,
                substitutos: [],
              },
            ],
          },

          almoco: {
            horario: "12:00",
            alimentos: [
              {
                id: 5,
                nome: "Arroz integral",
                quantidade: 100,
                substitutos: [],
              },
              {
                id: 6,
                nome: "Peito de frango grelhado",
                quantidade: 150,
                substitutos: [
                  {
                    id: 7,
                    nome: "Peixe grelhado",
                    quantidade: 150,
                  },
                ],
              },
            ],
          },

          lanche_tarde: {
            horario: "15:30",
            alimentos: [
              {
                id: 8,
                nome: "Banana",
                quantidade: 1,
                substitutos: [
                  {
                    id: 9,
                    nome: "Maçã",
                    quantidade: 1,
                  },
                ],
              },
            ],
          },

          jantar: {
            horario: "19:30",
            alimentos: [
              {
                id: 10,
                nome: "Omelete",
                quantidade: 2,
                substitutos: [],
              },
            ],
          },
        },
      },

      {
        id: "plano-2",
        dias: ["Terça", "Quinta", "Sábado", "Domingo"],
        refeicoes: {
          cafe_da_manha: {
            horario: "08:00",
            alimentos: [
              {
                id: 11,
                nome: "Pão francês",
                quantidade: 1,
                substitutos: [],
              },
            ],
          },

          almoco: {
            horario: "12:30",
            alimentos: [
              {
                id: 12,
                nome: "Arroz branco",
                quantidade: 150,
                substitutos: [],
              },
              {
                id: 13,
                nome: "Carne bovina",
                quantidade: 120,
                substitutos: [],
              },
            ],
          },

          ceia: {
            horario: "21:00",
            alimentos: [
              {
                id: 14,
                nome: "Iogurte natural",
                quantidade: 1,
                substitutos: [],
              },
            ],
          },
        },
      },
    ],
  },
  onSelecionarCombinacao: function (config: PlanoSemanal): void {
    throw new Error("Function not implemented.");
  }
}


//--------------------------------------------------COMPONENTE QUE MOSTRA AS COMBINAÇÕES---------------------------------------------------------------------
export function ModalCombinações({ planoSemanal, onSelecionarCombinacao }: Props) {
  const [ativo, setAtivo] = useState<string | null>(null);
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Combinações da semana</Text>
      <Text style={styles.subtitulo}>
        Clique em uma combinação para carregar os alimentos
      </Text>
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listaCombinacoes}
        >
          {PlanoSemanalMock.planoSemanal.configuracoes.map((config) => (
            <Pressable
              key={config.id}
              style={[styles.card, ativo === config.id && styles.cardAtivo]}
              onPress={() => {
                if (ativo === config.id) {
                setAtivo(null);
                return;
              }

              setAtivo(config.id);

              onSelecionarCombinacao(config);

              }}
            >
              <Text
                style={[
                  styles.textoDias,
                  ativo === config.id && styles.textoDiasAtivo,
                ]}
              >
                {config.dias.map((dia) => dia.slice(0, 3)).join(", ")}
              </Text>

              <Text style={styles.textoQuantidade}>
                {config.dias.length} dias
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
//--------------------------------------------------------STYLESHEET-----------------------------------------------------------------------
const styles = StyleSheet.create({
  //Utilizado no View que engloba tudo
  container: {
    width: 655,
    padding: 15,
    backgroundColor: "#f5f6f8",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E2E8F0",
  },
  //Utilizado no título do modal
  titulo: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
  },
  //Utilizado no subtitulo do modal
  subtitulo: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
    marginBottom: 15,
  },
  //Utilizado no ScrollView que engloba as combinações
  listaCombinacoes: {
    gap: 12,
    paddingRight: 12,
  },
  //Utilizado no card que engloba cada combinação
  card: {
    minWidth: 140,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
  },
  //Utilizado no texto que mostra os dias da semana
  textoDias: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#1E293B",
  },
  //Utilizado no texto que mostra a quantidade de dias
  textoQuantidade: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 5,
  },
  //Utilizado no card ativo, quando o usuário clica em uma combinação
  cardAtivo: {
    backgroundColor: "#E0F6EE",
    borderColor: "#13AF7A",
  },
  //Utilizado no texto dos dias da semana quando o card está ativo
  textoDiasAtivo: {
    color: "#047857",
  },
});
