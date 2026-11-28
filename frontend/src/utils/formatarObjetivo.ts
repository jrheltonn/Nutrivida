const OBJETIVOS: Record<string, string> = {
  GANHO_MASSA_MUSUCULAR: "Ganho de massa muscular",
  REEDUCACAO_ALIMENTAR: "Reeducação alimentar",
  MANUTENCAO_PESO: "Manutenção de peso",
  EMAGRECIMENTO_DEFINICAO: "Emagrecimento e definição",
};

export function formatarObjetivo(objetivo?: string | null): string {
  if (!objetivo) return "Não informado";
  if (OBJETIVOS[objetivo]) return OBJETIVOS[objetivo];
  const texto = objetivo.replace(/_/g, " ").toLowerCase();
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}