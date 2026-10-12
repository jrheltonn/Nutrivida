export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      alimento: {
        Row: {
          calcio: number | null
          carboidratos_g: number | null
          categoria: string | null
          cinzas: number | null
          cobre: number | null
          colesterol: number | null
          descricao: string
          energia_kcal: number | null
          energia_kj: number | null
          ferro: number | null
          fibra_g: number | null
          fosforo: number | null
          id_alimento: number
          lipidios_g: number | null
          magnesio: number | null
          manganes: number | null
          niacina: number | null
          piridoxina: number | null
          potassio: number | null
          proteina_g: number | null
          rae: number | null
          re: number | null
          retinol: number | null
          riboflavina: number | null
          sodio: number | null
          tiamina: number | null
          umidade_g: number | null
          vitamina_c: number | null
          zinco: number | null
        }
        Insert: {
          calcio?: number | null
          carboidratos_g?: number | null
          categoria?: string | null
          cinzas?: number | null
          cobre?: number | null
          colesterol?: number | null
          descricao: string
          energia_kcal?: number | null
          energia_kj?: number | null
          ferro?: number | null
          fibra_g?: number | null
          fosforo?: number | null
          id_alimento: number
          lipidios_g?: number | null
          magnesio?: number | null
          manganes?: number | null
          niacina?: number | null
          piridoxina?: number | null
          potassio?: number | null
          proteina_g?: number | null
          rae?: number | null
          re?: number | null
          retinol?: number | null
          riboflavina?: number | null
          sodio?: number | null
          tiamina?: number | null
          umidade_g?: number | null
          vitamina_c?: number | null
          zinco?: number | null
        }
        Update: {
          calcio?: number | null
          carboidratos_g?: number | null
          categoria?: string | null
          cinzas?: number | null
          cobre?: number | null
          colesterol?: number | null
          descricao?: string
          energia_kcal?: number | null
          energia_kj?: number | null
          ferro?: number | null
          fibra_g?: number | null
          fosforo?: number | null
          id_alimento?: number
          lipidios_g?: number | null
          magnesio?: number | null
          manganes?: number | null
          niacina?: number | null
          piridoxina?: number | null
          potassio?: number | null
          proteina_g?: number | null
          rae?: number | null
          re?: number | null
          retinol?: number | null
          riboflavina?: number | null
          sodio?: number | null
          tiamina?: number | null
          umidade_g?: number | null
          vitamina_c?: number | null
          zinco?: number | null
        }
        Relationships: []
      }
      consulta: {
        Row: {
          data_consulta: string
          horario_fim: string
          horario_inicio: string
          id_consulta: number
          id_responsavel: number | null
          local: string
          uuid_nutricionista: string
          uuid_paciente: string
        }
        Insert: {
          data_consulta: string
          horario_fim: string
          horario_inicio: string
          id_consulta?: never
          id_responsavel?: number | null
          local: string
          uuid_nutricionista: string
          uuid_paciente: string
        }
        Update: {
          data_consulta?: string
          horario_fim?: string
          horario_inicio?: string
          id_consulta?: never
          id_responsavel?: number | null
          local?: string
          uuid_nutricionista?: string
          uuid_paciente?: string
        }
        Relationships: [
          {
            foreignKeyName: "consulta_uuid_paciente_id_responsavel_fkey"
            columns: ["uuid_paciente", "id_responsavel"]
            isOneToOne: false
            referencedRelation: "paciente_responsavel"
            referencedColumns: ["uuid_paciente", "id_responsavel"]
          },
          {
            foreignKeyName: "consulta_uuid_paciente_uuid_nutricionista_fkey"
            columns: ["uuid_paciente", "uuid_nutricionista"]
            isOneToOne: false
            referencedRelation: "paciente"
            referencedColumns: ["uuid", "uuid_nutricionista"]
          },
        ]
      }
      consumo: {
        Row: {
          data_consumo: string
          horario: string | null
          id_consumo: number
          id_refeicao: number
        }
        Insert: {
          data_consumo: string
          horario?: string | null
          id_consumo?: never
          id_refeicao: number
        }
        Update: {
          data_consumo?: string
          horario?: string | null
          id_consumo?: never
          id_refeicao?: number
        }
        Relationships: [
          {
            foreignKeyName: "consumo_id_refeicao_fkey"
            columns: ["id_refeicao"]
            isOneToOne: false
            referencedRelation: "refeicao"
            referencedColumns: ["id_refeicao"]
          },
        ]
      }
      dieta: {
        Row: {
          id_dieta: number
          nome: string
          uuid_nutricionista: string
          uuid_paciente: string
        }
        Insert: {
          id_dieta?: never
          nome: string
          uuid_nutricionista: string
          uuid_paciente: string
        }
        Update: {
          id_dieta?: never
          nome?: string
          uuid_nutricionista?: string
          uuid_paciente?: string
        }
        Relationships: [
          {
            foreignKeyName: "dieta_uuid_paciente_uuid_nutricionista_fkey"
            columns: ["uuid_paciente", "uuid_nutricionista"]
            isOneToOne: false
            referencedRelation: "paciente"
            referencedColumns: ["uuid", "uuid_nutricionista"]
          },
        ]
      }
      documento: {
        Row: {
          arquivo_url: string
          id_documento: number
          nome: string
          tipo: string | null
          uuid_usuario: string
        }
        Insert: {
          arquivo_url: string
          id_documento?: never
          nome: string
          tipo?: string | null
          uuid_usuario: string
        }
        Update: {
          arquivo_url?: string
          id_documento?: never
          nome?: string
          tipo?: string | null
          uuid_usuario?: string
        }
        Relationships: [
          {
            foreignKeyName: "documento_uuid_usuario_fkey"
            columns: ["uuid_usuario"]
            isOneToOne: false
            referencedRelation: "usuario"
            referencedColumns: ["uuid"]
          },
        ]
      }
      especialidade_nutricionista: {
        Row: {
          especialidade: string
          uuid_nutricionista: string
        }
        Insert: {
          especialidade: string
          uuid_nutricionista: string
        }
        Update: {
          especialidade?: string
          uuid_nutricionista?: string
        }
        Relationships: [
          {
            foreignKeyName: "especialidade_nutricionista_uuid_nutricionista_fkey"
            columns: ["uuid_nutricionista"]
            isOneToOne: false
            referencedRelation: "nutricionista"
            referencedColumns: ["uuid"]
          },
        ]
      }
      item_alimentar: {
        Row: {
          id_alimento: number
          id_refeicao: number
          quantidade_g: number
        }
        Insert: {
          id_alimento: number
          id_refeicao: number
          quantidade_g: number
        }
        Update: {
          id_alimento?: number
          id_refeicao?: number
          quantidade_g?: number
        }
        Relationships: [
          {
            foreignKeyName: "item_alimentar_id_alimento_fkey"
            columns: ["id_alimento"]
            isOneToOne: false
            referencedRelation: "alimento"
            referencedColumns: ["id_alimento"]
          },
          {
            foreignKeyName: "item_alimentar_id_refeicao_fkey"
            columns: ["id_refeicao"]
            isOneToOne: false
            referencedRelation: "refeicao"
            referencedColumns: ["id_refeicao"]
          },
        ]
      }
      item_consumido: {
        Row: {
          id_alimento: number
          id_consumo: number
          quantidade_g: number
        }
        Insert: {
          id_alimento: number
          id_consumo: number
          quantidade_g: number
        }
        Update: {
          id_alimento?: number
          id_consumo?: number
          quantidade_g?: number
        }
        Relationships: [
          {
            foreignKeyName: "item_consumido_id_alimento_fkey"
            columns: ["id_alimento"]
            isOneToOne: false
            referencedRelation: "alimento"
            referencedColumns: ["id_alimento"]
          },
          {
            foreignKeyName: "item_consumido_id_consumo_fkey"
            columns: ["id_consumo"]
            isOneToOne: false
            referencedRelation: "consumo"
            referencedColumns: ["id_consumo"]
          },
        ]
      }
      medicao_corporal: {
        Row: {
          altura_cm: number | null
          cintura_cm: number | null
          data_medicao: string
          id_medicao: number
          peso_kg: number | null
          quadril_cm: number | null
          uuid_paciente: string
        }
        Insert: {
          altura_cm?: number | null
          cintura_cm?: number | null
          data_medicao: string
          id_medicao?: never
          peso_kg?: number | null
          quadril_cm?: number | null
          uuid_paciente: string
        }
        Update: {
          altura_cm?: number | null
          cintura_cm?: number | null
          data_medicao?: string
          id_medicao?: never
          peso_kg?: number | null
          quadril_cm?: number | null
          uuid_paciente?: string
        }
        Relationships: [
          {
            foreignKeyName: "medicao_corporal_uuid_paciente_fkey"
            columns: ["uuid_paciente"]
            isOneToOne: false
            referencedRelation: "paciente"
            referencedColumns: ["uuid"]
          },
        ]
      }
      nutricionista: {
        Row: {
          crn: string
          uuid: string
        }
        Insert: {
          crn: string
          uuid: string
        }
        Update: {
          crn?: string
          uuid?: string
        }
        Relationships: [
          {
            foreignKeyName: "nutricionista_uuid_fkey"
            columns: ["uuid"]
            isOneToOne: true
            referencedRelation: "usuario"
            referencedColumns: ["uuid"]
          },
        ]
      }
      paciente: {
        Row: {
          meta: string | null
          uuid: string
          uuid_nutricionista: string
        }
        Insert: {
          meta?: string | null
          uuid: string
          uuid_nutricionista: string
        }
        Update: {
          meta?: string | null
          uuid?: string
          uuid_nutricionista?: string
        }
        Relationships: [
          {
            foreignKeyName: "paciente_uuid_fkey"
            columns: ["uuid"]
            isOneToOne: true
            referencedRelation: "usuario"
            referencedColumns: ["uuid"]
          },
          {
            foreignKeyName: "paciente_uuid_nutricionista_fkey"
            columns: ["uuid_nutricionista"]
            isOneToOne: false
            referencedRelation: "nutricionista"
            referencedColumns: ["uuid"]
          },
        ]
      }
      paciente_responsavel: {
        Row: {
          id_responsavel: number
          parentesco: string
          uuid_paciente: string
        }
        Insert: {
          id_responsavel: number
          parentesco: string
          uuid_paciente: string
        }
        Update: {
          id_responsavel?: number
          parentesco?: string
          uuid_paciente?: string
        }
        Relationships: [
          {
            foreignKeyName: "paciente_responsavel_id_responsavel_fkey"
            columns: ["id_responsavel"]
            isOneToOne: false
            referencedRelation: "responsavel"
            referencedColumns: ["id_responsavel"]
          },
          {
            foreignKeyName: "paciente_responsavel_uuid_paciente_fkey"
            columns: ["uuid_paciente"]
            isOneToOne: false
            referencedRelation: "paciente"
            referencedColumns: ["uuid"]
          },
        ]
      }
      paciente_restricao: {
        Row: {
          id_restricao: number
          observacao: string | null
          uuid_paciente: string
        }
        Insert: {
          id_restricao: number
          observacao?: string | null
          uuid_paciente: string
        }
        Update: {
          id_restricao?: number
          observacao?: string | null
          uuid_paciente?: string
        }
        Relationships: [
          {
            foreignKeyName: "paciente_restricao_id_restricao_fkey"
            columns: ["id_restricao"]
            isOneToOne: false
            referencedRelation: "restricao"
            referencedColumns: ["id_restricao"]
          },
          {
            foreignKeyName: "paciente_restricao_uuid_paciente_fkey"
            columns: ["uuid_paciente"]
            isOneToOne: false
            referencedRelation: "paciente"
            referencedColumns: ["uuid"]
          },
        ]
      }
      refeicao: {
        Row: {
          horario_fim: string | null
          horario_inicio: string
          id_dieta: number
          id_refeicao: number
          local: string | null
          tipo_refeicao: string
        }
        Insert: {
          horario_fim?: string | null
          horario_inicio: string
          id_dieta: number
          id_refeicao?: never
          local?: string | null
          tipo_refeicao: string
        }
        Update: {
          horario_fim?: string | null
          horario_inicio?: string
          id_dieta?: number
          id_refeicao?: never
          local?: string | null
          tipo_refeicao?: string
        }
        Relationships: [
          {
            foreignKeyName: "refeicao_id_dieta_fkey"
            columns: ["id_dieta"]
            isOneToOne: false
            referencedRelation: "dieta"
            referencedColumns: ["id_dieta"]
          },
        ]
      }
      responsavel: {
        Row: {
          documento: string | null
          email: string | null
          id_responsavel: number
          nome: string
          telefone: string | null
        }
        Insert: {
          documento?: string | null
          email?: string | null
          id_responsavel?: never
          nome: string
          telefone?: string | null
        }
        Update: {
          documento?: string | null
          email?: string | null
          id_responsavel?: never
          nome?: string
          telefone?: string | null
        }
        Relationships: []
      }
      restricao: {
        Row: {
          descricao: string | null
          id_restricao: number
          nome: string
          tipo: string
        }
        Insert: {
          descricao?: string | null
          id_restricao?: never
          nome: string
          tipo: string
        }
        Update: {
          descricao?: string | null
          id_restricao?: never
          nome?: string
          tipo?: string
        }
        Relationships: []
      }
      restricao_alimento: {
        Row: {
          id_alimento: number
          id_restricao: number
        }
        Insert: {
          id_alimento: number
          id_restricao: number
        }
        Update: {
          id_alimento?: number
          id_restricao?: number
        }
        Relationships: [
          {
            foreignKeyName: "restricao_alimento_id_alimento_fkey"
            columns: ["id_alimento"]
            isOneToOne: false
            referencedRelation: "alimento"
            referencedColumns: ["id_alimento"]
          },
          {
            foreignKeyName: "restricao_alimento_id_restricao_fkey"
            columns: ["id_restricao"]
            isOneToOne: false
            referencedRelation: "restricao"
            referencedColumns: ["id_restricao"]
          },
        ]
      }
      usuario: {
        Row: {
          email: string
          foto: string | null
          nome: string
          senha_hash: string
          telefone: string | null
          uuid: string
        }
        Insert: {
          email: string
          foto?: string | null
          nome: string
          senha_hash: string
          telefone?: string | null
          uuid: string
        }
        Update: {
          email?: string
          foto?: string | null
          nome?: string
          senha_hash?: string
          telefone?: string | null
          uuid?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
