export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          company_id: string;
          email: string;
          name: string;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          email: string;
          name: string;
          role: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          email?: string;
          name?: string;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      reports: {
        Row: {
          id: string;
          company_id: string;
          name: string;
          description: string | null;
          template_id: string | null;
          data_source_id: string | null;
          frequency: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          name: string;
          description?: string | null;
          template_id?: string | null;
          data_source_id?: string | null;
          frequency?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          name?: string;
          description?: string | null;
          template_id?: string | null;
          data_source_id?: string | null;
          frequency?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      report_runs: {
        Row: {
          id: string;
          report_id: string;
          company_id: string;
          status: string;
          started_at: string | null;
          completed_at: string | null;
          error: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          report_id: string;
          company_id: string;
          status?: string;
          started_at?: string | null;
          completed_at?: string | null;
          error?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          report_id?: string;
          company_id?: string;
          status?: string;
          started_at?: string | null;
          completed_at?: string | null;
          error?: string | null;
          created_at?: string;
        };
      };
      company_invitations: {
        Row: {
          id: string;
          company_id: string;
          email: string;
          role: string;
          token: string;
          status: string;
          invited_by: string;
          expires_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          email: string;
          role: string;
          token?: string;
          status?: string;
          invited_by: string;
          expires_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          email?: string;
          role?: string;
          token?: string;
          status?: string;
          invited_by?: string;
          expires_at?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      templates: {
        Row: {
          id: string;
          company_id: string;
          name: string;
          description: string | null;
          config: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          name: string;
          description?: string | null;
          config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          name?: string;
          description?: string | null;
          config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      data_sources: {
        Row: {
          id: string;
          company_id: string;
          name: string;
          type: string;
          config: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          name: string;
          type: string;
          config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          name?: string;
          type?: string;
          config?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      metrics: {
        Row: {
          id: string;
          report_id: string;
          company_id: string;
          name: string;
          formula: string | null;
          field: string | null;
          aggregation: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          report_id: string;
          company_id: string;
          name: string;
          formula?: string | null;
          field?: string | null;
          aggregation?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          report_id?: string;
          company_id?: string;
          name?: string;
          formula?: string | null;
          field?: string | null;
          aggregation?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      report_filters: {
        Row: {
          id: string;
          report_id: string;
          company_id: string;
          field: string;
          operator: string;
          value: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          report_id: string;
          company_id: string;
          field: string;
          operator: string;
          value: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          report_id?: string;
          company_id?: string;
          field?: string;
          operator?: string;
          value?: string;
          created_at?: string;
        };
      };
      report_recipients: {
        Row: {
          id: string;
          report_id: string;
          company_id: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          report_id: string;
          company_id: string;
          email: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          report_id?: string;
          company_id?: string;
          email?: string;
          created_at?: string;
        };
      };
      schedules: {
        Row: {
          id: string;
          report_id: string;
          company_id: string;
          frequency: string;
          cron_expression: string | null;
          enabled: boolean;
          last_run_at: string | null;
          next_run_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          report_id: string;
          company_id: string;
          frequency: string;
          cron_expression?: string | null;
          enabled?: boolean;
          last_run_at?: string | null;
          next_run_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          report_id?: string;
          company_id?: string;
          frequency?: string;
          cron_expression?: string | null;
          enabled?: boolean;
          last_run_at?: string | null;
          next_run_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      generated_files: {
        Row: {
          id: string;
          report_run_id: string;
          company_id: string;
          file_type: string;
          file_path: string;
          file_size: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          report_run_id: string;
          company_id: string;
          file_type: string;
          file_path: string;
          file_size?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          report_run_id?: string;
          company_id?: string;
          file_type?: string;
          file_path?: string;
          file_size?: number | null;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
