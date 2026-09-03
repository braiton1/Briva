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
    PostgrestVersion: "14.5"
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
      contact_status_history: {
        Row: {
          changed_by: string | null
          contact_id: string
          created_at: string
          id: number
          status: Database["public"]["Enums"]["contact_status"]
        }
        Insert: {
          changed_by?: string | null
          contact_id: string
          created_at?: string
          id?: never
          status: Database["public"]["Enums"]["contact_status"]
        }
        Update: {
          changed_by?: string | null
          contact_id?: string
          created_at?: string
          id?: never
          status?: Database["public"]["Enums"]["contact_status"]
        }
        Relationships: [
          {
            foreignKeyName: "contact_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_status_history_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          approximate_location: string
          client_id: string
          coverage_area_id: number | null
          created_at: string
          description: string
          follow_up_at: string
          follow_up_sent_at: string | null
          id: string
          professional_id: string
          requested_date: string
          service_id: number
          status: Database["public"]["Enums"]["contact_status"]
          updated_at: string
        }
        Insert: {
          approximate_location: string
          client_id: string
          coverage_area_id?: number | null
          created_at?: string
          description: string
          follow_up_at: string
          follow_up_sent_at?: string | null
          id?: string
          professional_id: string
          requested_date: string
          service_id: number
          status?: Database["public"]["Enums"]["contact_status"]
          updated_at?: string
        }
        Update: {
          approximate_location?: string
          client_id?: string
          coverage_area_id?: number | null
          created_at?: string
          description?: string
          follow_up_at?: string
          follow_up_sent_at?: string | null
          id?: string
          professional_id?: string
          requested_date?: string
          service_id?: number
          status?: Database["public"]["Enums"]["contact_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_coverage_area_id_fkey"
            columns: ["coverage_area_id"]
            isOneToOne: false
            referencedRelation: "coverage_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "contacts_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      coverage_areas: {
        Row: {
          id: number
          is_active: boolean
          name: string
          slug: string
        }
        Insert: {
          id?: never
          is_active?: boolean
          name: string
          slug: string
        }
        Update: {
          id?: never
          is_active?: boolean
          name?: string
          slug?: string
        }
        Relationships: []
      }
      identity_verifications: {
        Row: {
          created_at: string
          delete_documents_after: string | null
          document_back_path: string
          document_front_path: string
          id: string
          professional_id: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          selfie_path: string
          status: Database["public"]["Enums"]["verification_status"]
        }
        Insert: {
          created_at?: string
          delete_documents_after?: string | null
          document_back_path: string
          document_front_path: string
          id?: string
          professional_id: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_path: string
          status?: Database["public"]["Enums"]["verification_status"]
        }
        Update: {
          created_at?: string
          delete_documents_after?: string | null
          document_back_path?: string
          document_front_path?: string
          id?: string
          professional_id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          selfie_path?: string
          status?: Database["public"]["Enums"]["verification_status"]
        }
        Relationships: [
          {
            foreignKeyName: "identity_verifications_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "identity_verifications_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_coverage_areas: {
        Row: {
          coverage_area_id: number
          professional_id: string
        }
        Insert: {
          coverage_area_id: number
          professional_id: string
        }
        Update: {
          coverage_area_id?: number
          professional_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_coverage_areas_coverage_area_id_fkey"
            columns: ["coverage_area_id"]
            isOneToOne: false
            referencedRelation: "coverage_areas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_coverage_areas_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      professional_profiles: {
        Row: {
          avatar_path: string | null
          bio: string | null
          created_at: string
          headline: string | null
          identity_status: Database["public"]["Enums"]["verification_status"]
          is_profile_complete: boolean
          public_slug: string
          response_rate: number | null
          status: Database["public"]["Enums"]["profile_status"]
          total_contacts: number
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_path?: string | null
          bio?: string | null
          created_at?: string
          headline?: string | null
          identity_status?: Database["public"]["Enums"]["verification_status"]
          is_profile_complete?: boolean
          public_slug: string
          response_rate?: number | null
          status?: Database["public"]["Enums"]["profile_status"]
          total_contacts?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_path?: string | null
          bio?: string | null
          created_at?: string
          headline?: string | null
          identity_status?: Database["public"]["Enums"]["verification_status"]
          is_profile_complete?: boolean
          public_slug?: string
          response_rate?: number | null
          status?: Database["public"]["Enums"]["profile_status"]
          total_contacts?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_services: {
        Row: {
          description: string | null
          professional_id: string
          service_id: number
        }
        Insert: {
          description?: string | null
          professional_id: string
          service_id: number
        }
        Update: {
          description?: string | null
          professional_id?: string
          service_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "professional_services_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "professional_services_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          first_name: string
          id: string
          last_name: string
          phone: string | null
          phone_verified_at: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          first_name: string
          id: string
          last_name: string
          phone?: string | null
          phone_verified_at?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          first_name?: string
          id?: string
          last_name?: string
          phone?: string | null
          phone_verified_at?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          contact_id: string | null
          created_at: string
          details: string
          id: string
          professional_id: string | null
          reason: string
          reporter_id: string
          resolved_at: string | null
          review_id: string | null
          status: string
        }
        Insert: {
          contact_id?: string | null
          created_at?: string
          details: string
          id?: string
          professional_id?: string | null
          reason: string
          reporter_id: string
          resolved_at?: string | null
          review_id?: string | null
          status?: string
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          details?: string
          id?: string
          professional_id?: string | null
          reason?: string
          reporter_id?: string
          resolved_at?: string | null
          review_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          client_id: string
          comment: string
          communication: number
          contact_id: string
          created_at: string
          id: string
          is_visible: boolean
          professional_id: string
          punctuality: number
          quality: number
          rating: number
          updated_at: string
        }
        Insert: {
          client_id: string
          comment: string
          communication: number
          contact_id: string
          created_at?: string
          id?: string
          is_visible?: boolean
          professional_id: string
          punctuality: number
          quality: number
          rating: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          comment?: string
          communication?: number
          contact_id?: string
          created_at?: string
          id?: string
          is_visible?: boolean
          professional_id?: string
          punctuality?: number
          quality?: number
          rating?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: true
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      services: {
        Row: {
          id: number
          is_active: boolean
          name: string
          requires_license: boolean
          slug: string
        }
        Insert: {
          id?: never
          is_active?: boolean
          name: string
          requires_license?: boolean
          slug: string
        }
        Update: {
          id?: never
          is_active?: boolean
          name?: string
          requires_license?: boolean
          slug?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          ends_at: string | null
          id: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          professional_id: string
          starts_at: string
          status: string
        }
        Insert: {
          created_at?: string
          ends_at?: string | null
          id?: string
          plan?: Database["public"]["Enums"]["subscription_plan"]
          professional_id: string
          starts_at?: string
          status?: string
        }
        Update: {
          created_at?: string
          ends_at?: string | null
          id?: string
          plan?: Database["public"]["Enums"]["subscription_plan"]
          professional_id?: string
          starts_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_professional_id_fkey"
            columns: ["professional_id"]
            isOneToOne: false
            referencedRelation: "professional_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      register_contact_lead: {
        Args: {
          p_client_email: string
          p_client_name: string
          p_description: string
          p_follow_up_at: string
          p_approximate_location: string
          p_professional_name: string
          p_professional_ref: number
          p_requested_date?: string | null
          p_service_name: string
          p_timing: string
        }
        Returns: string
      }
    }
    Enums: {
      contact_status:
        | "contacted"
        | "coordinating"
        | "completed"
        | "not_completed"
      profile_status:
        | "draft"
        | "pending_review"
        | "active"
        | "suspended"
        | "rejected"
      subscription_plan: "free" | "active" | "pro"
      user_role: "client" | "professional" | "admin"
      verification_status: "not_started" | "pending" | "verified" | "rejected"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
    Enums: {
      contact_status: [
        "contacted",
        "coordinating",
        "completed",
        "not_completed",
      ],
      profile_status: [
        "draft",
        "pending_review",
        "active",
        "suspended",
        "rejected",
      ],
      subscription_plan: ["free", "active", "pro"],
      user_role: ["client", "professional", "admin"],
      verification_status: ["not_started", "pending", "verified", "rejected"],
    },
  },
} as const
