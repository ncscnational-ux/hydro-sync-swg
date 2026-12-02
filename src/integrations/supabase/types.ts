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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      alerts: {
        Row: {
          device_id: string | null
          id: string
          property_id: string
          recommendation: string
          recorded_at: string
          severity: string
          status: string
          title: string
          zone_id: string | null
        }
        ComputedFields: never
        Insert: {
          device_id?: string | null
          id: string
          property_id: string
          recommendation: string
          recorded_at: string
          severity: string
          status?: string
          title: string
          zone_id?: string | null
        }
        Update: {
          device_id?: string | null
          id?: string
          property_id?: string
          recommendation?: string
          recorded_at?: string
          severity?: string
          status?: string
          title?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alerts_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_accounts: {
        Row: {
          description: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          description: string
          id: string
          name: string
        }
        Update: {
          description?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      devices: {
        Row: {
          category: string
          controller_id: string
          device_type: string
          firmware: string
          id: string
          location: string
          metric: string
          name: string
          property_id: string
          simulated: boolean
          status: string
          unit: string
          zone_id: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          controller_id: string
          device_type: string
          firmware?: string
          id: string
          location: string
          metric: string
          name: string
          property_id: string
          simulated?: boolean
          status: string
          unit: string
          zone_id?: string | null
        }
        Update: {
          category?: string
          controller_id?: string
          device_type?: string
          firmware?: string
          id?: string
          location?: string
          metric?: string
          name?: string
          property_id?: string
          simulated?: boolean
          status?: string
          unit?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "devices_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devices_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance: {
        Row: {
          completed_at: string | null
          due_at: string
          id: string
          installed_at: string
          interval_days: number
          kind: string
          property_id: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          due_at: string
          id: string
          installed_at: string
          interval_days: number
          kind: string
          property_id: string
          status?: string
          title: string
        }
        Update: {
          completed_at?: string | null
          due_at?: string
          id?: string
          installed_at?: string
          interval_days?: number
          kind?: string
          property_id?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      operations: {
        Row: {
          action: string
          device_id: string | null
          id: string
          property_id: string
          reason: string
          recorded_at: string
          simulated: boolean
        }
        ComputedFields: never
        Insert: {
          action: string
          device_id?: string | null
          id?: string
          property_id: string
          reason: string
          recorded_at?: string
          simulated?: boolean
        }
        Update: {
          action?: string
          device_id?: string | null
          id?: string
          property_id?: string
          reason?: string
          recorded_at?: string
          simulated?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "operations_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "operations_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          display_name: string
          id: string
          preferences: NonNullable<Json>
          theme: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          display_name?: string
          id: string
          preferences?: NonNullable<Json>
          theme?: string
        }
        Update: {
          avatar_url?: string | null
          display_name?: string
          id?: string
          preferences?: NonNullable<Json>
          theme?: string
        }
        Relationships: []
      }
      properties: {
        Row: {
          created_at: string
          daily_base: number
          demo_id: string | null
          hardware_connected: boolean
          id: string
          kind: string
          municipal_zone: string
          name: string
          owner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_base?: number
          demo_id?: string | null
          hardware_connected?: boolean
          id: string
          kind: string
          municipal_zone?: string
          name: string
          owner_id?: string | null
        }
        Update: {
          created_at?: string
          daily_base?: number
          demo_id?: string | null
          hardware_connected?: boolean
          id?: string
          kind?: string
          municipal_zone?: string
          name?: string
          owner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "properties_demo_id_fkey"
            columns: ["demo_id"]
            isOneToOne: false
            referencedRelation: "demo_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      readings: {
        Row: {
          id: number
          measurements: NonNullable<Json>
          property_id: string
          recorded_at: string
          simulated: boolean
        }
        ComputedFields: never
        Insert: {
          id?: never
          measurements: NonNullable<Json>
          property_id: string
          recorded_at: string
          simulated?: boolean
        }
        Update: {
          id?: never
          measurements?: NonNullable<Json>
          property_id?: string
          recorded_at?: string
          simulated?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "readings_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      zones: {
        Row: {
          id: string
          kind: string
          name: string
          property_id: string
          share: number
        }
        ComputedFields: never
        Insert: {
          id: string
          kind: string
          name: string
          property_id: string
          share: number
        }
        Update: {
          id?: string
          kind?: string
          name?: string
          property_id?: string
          share?: number
        }
        Relationships: [
          {
            foreignKeyName: "zones_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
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
  public: {
    Enums: {},
  },
} as const
