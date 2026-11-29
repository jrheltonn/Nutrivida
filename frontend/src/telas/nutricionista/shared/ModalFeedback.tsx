import { View, Text, Modal, Pressable, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./ModalFeedback.styles";

export type TipoFeedback = "sucesso" | "erro" | "aviso" | "confirmacao";

export interface FeedbackConfig {
  tipo: TipoFeedback;
  titulo: string;
  mensagem: string;
  textoConfirmar?: string;
  onConfirmar?: () => void | Promise<void>;
}

interface ModalFeedbackProps extends FeedbackConfig {
  visivel: boolean;
  carregando?: boolean;
  onFechar: () => void;
}

const configuracoes = {
  sucesso: {
    icone: "checkmark-circle-outline",
    cor: "#16845B",
    fundo: "#E8F7EF",
  },
  erro: {
    icone: "close-circle-outline",
    cor: "#DC2626",
    fundo: "#FEECEC",
  },
  aviso: {
    icone: "warning-outline",
    cor: "#B7791F",
    fundo: "#FFF4DF",
  },
  confirmacao: {
    icone: "alert-circle-outline",
    cor: "#DC2626",
    fundo: "#FEECEC",
  },
} as const;

export function ModalFeedback({
  visivel,
  tipo,
  titulo,
  mensagem,
  textoConfirmar,
  carregando = false,
  onConfirmar,
  onFechar,
}: ModalFeedbackProps) {
  const config = configuracoes[tipo];
  const ehConfirmacao = tipo === "confirmacao";

  return (
    <Modal
      visible={visivel}
      transparent
      animationType="fade"
      onRequestClose={() => {
        if (!carregando) onFechar();
      }}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Pressable
            style={styles.fechar}
            onPress={onFechar}
            disabled={carregando}
          >
            <Ionicons name="close" size={24} color="#64748B" />
          </Pressable>

          <View
            style={[styles.iconeContainer, { backgroundColor: config.fundo }]}
          >
            <Ionicons name={config.icone} size={36} color={config.cor} />
          </View>

          <Text style={styles.titulo}>{titulo}</Text>

          <Text style={styles.mensagem}>{mensagem}</Text>

          <View style={styles.botoes}>
            {ehConfirmacao && (
              <Pressable
                style={styles.botaoCancelar}
                onPress={onFechar}
                disabled={carregando}
              >
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </Pressable>
            )}

            <Pressable
              style={[
                styles.botaoPrincipal,
                {
                  backgroundColor: ehConfirmacao ? config.cor : "#34846B",
                },
                carregando && { opacity: 0.6 },
              ]}
              disabled={carregando}
              onPress={ehConfirmacao ? onConfirmar : onFechar}
            >
              {carregando ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.textoPrincipal}>
                  {textoConfirmar ??
                    (ehConfirmacao ? "Confirmar" : "Entendido")}
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
