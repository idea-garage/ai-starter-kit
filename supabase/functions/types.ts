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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      agent_jobs: {
        Row: {
          app_id: string | null
          created_at: string
          error_message: string | null
          finished_at: string | null
          id: number
          next_step: string | null
          process_type: string
          project_id: string | null
          started_at: string | null
          status: string
          step: string
          updated_at: string
          workspace_id: string | null
        }
        Insert: {
          app_id?: string | null
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: number
          next_step?: string | null
          process_type?: string
          project_id?: string | null
          started_at?: string | null
          status: string
          step: string
          updated_at?: string
          workspace_id?: string | null
        }
        Update: {
          app_id?: string | null
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: number
          next_step?: string | null
          process_type?: string
          project_id?: string | null
          started_at?: string | null
          status?: string
          step?: string
          updated_at?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_jobs_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_jobs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_jobs_step_process_type_fkey"
            columns: ["step", "process_type"]
            isOneToOne: false
            referencedRelation: "m_steps"
            referencedColumns: ["key", "process_type"]
          },
        ]
      }
      agent_operations: {
        Row: {
          agent_func: string | null
          agent_job_id: number
          app_id: string
          created_at: string
          error_message: string | null
          finished_at: string | null
          id: number
          message: string | null
          operation: string
          result_json: Json | null
          started_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          agent_func?: string | null
          agent_job_id: number
          app_id: string
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: number
          message?: string | null
          operation: string
          result_json?: Json | null
          started_at?: string | null
          status: string
          updated_at?: string
        }
        Update: {
          agent_func?: string | null
          agent_job_id?: number
          app_id?: string
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: number
          message?: string | null
          operation?: string
          result_json?: Json | null
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_operations_agent_job_id_fkey"
            columns: ["agent_job_id"]
            isOneToOne: false
            referencedRelation: "agent_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_operations_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
        ]
      }
      agents: {
        Row: {
          agent_level: number
          agent_name: string
          created_at: string | null
          creator: string | null
          credit_per_token: number
          is_active: boolean
          is_premium: boolean
          is_reasoning: boolean
          key: string
          model_name: string
          order_no: number | null
          provider: string
          settings: Json | null
          token_limit_per_day: number | null
          token_limit_per_hour: number | null
        }
        Insert: {
          agent_level: number
          agent_name: string
          created_at?: string | null
          creator?: string | null
          credit_per_token: number
          is_active?: boolean
          is_premium?: boolean
          is_reasoning?: boolean
          key: string
          model_name: string
          order_no?: number | null
          provider: string
          settings?: Json | null
          token_limit_per_day?: number | null
          token_limit_per_hour?: number | null
        }
        Update: {
          agent_level?: number
          agent_name?: string
          created_at?: string | null
          creator?: string | null
          credit_per_token?: number
          is_active?: boolean
          is_premium?: boolean
          is_reasoning?: boolean
          key?: string
          model_name?: string
          order_no?: number | null
          provider?: string
          settings?: Json | null
          token_limit_per_day?: number | null
          token_limit_per_hour?: number | null
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          ai_response: string | null
          ai_tool_result: Json | null
          created_at: string | null
          id: string
          is_satisfactory: boolean | null
          media_type: string | null
          media_urls: string[] | null
          message_order: number
          message_type: string
          metadata: Json | null
          role: string
          session_id: string
          system_prompt: string | null
          user_id: string | null
          user_instruction: string | null
        }
        Insert: {
          ai_response?: string | null
          ai_tool_result?: Json | null
          created_at?: string | null
          id?: string
          is_satisfactory?: boolean | null
          media_type?: string | null
          media_urls?: string[] | null
          message_order: number
          message_type?: string
          metadata?: Json | null
          role: string
          session_id: string
          system_prompt?: string | null
          user_id?: string | null
          user_instruction?: string | null
        }
        Update: {
          ai_response?: string | null
          ai_tool_result?: Json | null
          created_at?: string | null
          id?: string
          is_satisfactory?: boolean | null
          media_type?: string | null
          media_urls?: string[] | null
          message_order?: number
          message_type?: string
          metadata?: Json | null
          role?: string
          session_id?: string
          system_prompt?: string | null
          user_id?: string | null
          user_instruction?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_sessions: {
        Row: {
          action_type: string
          agent_key: string | null
          ai_tool_type: string | null
          completed_at: string | null
          content_id: string | null
          content_type: string | null
          created_at: string | null
          id: string
          is_ai_generated_title: boolean
          is_completed: boolean
          is_public: boolean
          language_code: string
          metadata: Json | null
          status: string
          target_type: string
          title: string
          tool_session_data: Json | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          action_type: string
          agent_key?: string | null
          ai_tool_type?: string | null
          completed_at?: string | null
          content_id?: string | null
          content_type?: string | null
          created_at?: string | null
          id?: string
          is_ai_generated_title?: boolean
          is_completed?: boolean
          is_public?: boolean
          language_code?: string
          metadata?: Json | null
          status?: string
          target_type: string
          title: string
          tool_session_data?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          action_type?: string
          agent_key?: string | null
          ai_tool_type?: string | null
          completed_at?: string | null
          content_id?: string | null
          content_type?: string | null
          created_at?: string | null
          id?: string
          is_ai_generated_title?: boolean
          is_completed?: boolean
          is_public?: boolean
          language_code?: string
          metadata?: Json | null
          status?: string
          target_type?: string
          title?: string
          tool_session_data?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_sessions_agent_key_fkey"
            columns: ["agent_key"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["key"]
          },
        ]
      }
      ai_usage_logs: {
        Row: {
          action: string
          agent_key: string
          created_at: string | null
          credit_used: number
          details: Json | null
          id: string
          input_token_count: number
          output_token_count: number
          project_id: string | null
          request_id: string | null
          total_token_count: number
          user_id: string
        }
        Insert: {
          action: string
          agent_key: string
          created_at?: string | null
          credit_used?: number
          details?: Json | null
          id?: string
          input_token_count: number
          output_token_count: number
          project_id?: string | null
          request_id?: string | null
          total_token_count: number
          user_id: string
        }
        Update: {
          action?: string
          agent_key?: string
          created_at?: string | null
          credit_used?: number
          details?: Json | null
          id?: string
          input_token_count?: number
          output_token_count?: number
          project_id?: string | null
          request_id?: string | null
          total_token_count?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_usage_logs_agent_key_fkey"
            columns: ["agent_key"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "ai_usage_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      app_check_notes: {
        Row: {
          app_check_id: string | null
          created_at: string | null
          id: string
          note_content: string
          updated_at: string | null
        }
        Insert: {
          app_check_id?: string | null
          created_at?: string | null
          id?: string
          note_content: string
          updated_at?: string | null
        }
        Update: {
          app_check_id?: string | null
          created_at?: string | null
          id?: string
          note_content?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_check_notes_app_check_id_fkey"
            columns: ["app_check_id"]
            isOneToOne: false
            referencedRelation: "app_checks"
            referencedColumns: ["id"]
          },
        ]
      }
      app_checks: {
        Row: {
          app_id: string | null
          completed_at: string | null
          created_at: string | null
          id: string
          is_completed: boolean | null
          notes: string | null
          skill_check_id: string | null
          updated_at: string | null
        }
        Insert: {
          app_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          notes?: string | null
          skill_check_id?: string | null
          updated_at?: string | null
        }
        Update: {
          app_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          notes?: string | null
          skill_check_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_checks_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "app_checks_skill_check_id_fkey"
            columns: ["skill_check_id"]
            isOneToOne: false
            referencedRelation: "skill_checks"
            referencedColumns: ["id"]
          },
        ]
      }
      app_commits: {
        Row: {
          app_id: string | null
          commit_hash: string
          committer_email: string
          committer_name: string
          created_at: string
          id: string
          message: string
          repository_id: number
          repository_url: string
          timestamp: string
        }
        Insert: {
          app_id?: string | null
          commit_hash: string
          committer_email: string
          committer_name: string
          created_at?: string
          id?: string
          message: string
          repository_id: number
          repository_url: string
          timestamp: string
        }
        Update: {
          app_id?: string | null
          commit_hash?: string
          committer_email?: string
          committer_name?: string
          created_at?: string
          id?: string
          message?: string
          repository_id?: number
          repository_url?: string
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_commits_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
        ]
      }
      app_documents: {
        Row: {
          app_id: string | null
          content: string | null
          content_length: number | null
          created_at: string | null
          creator_id: string | null
          file_name: string | null
          file_path: string
          github_sha: string | null
          id: string
          last_synced_at: string | null
          last_vectorized_at: string | null
          project_id: string | null
          repository_id: number | null
          repository_name: string | null
          updated_at: string | null
          vector_count: number | null
        }
        Insert: {
          app_id?: string | null
          content?: string | null
          content_length?: number | null
          created_at?: string | null
          creator_id?: string | null
          file_name?: string | null
          file_path: string
          github_sha?: string | null
          id?: string
          last_synced_at?: string | null
          last_vectorized_at?: string | null
          project_id?: string | null
          repository_id?: number | null
          repository_name?: string | null
          updated_at?: string | null
          vector_count?: number | null
        }
        Update: {
          app_id?: string | null
          content?: string | null
          content_length?: number | null
          created_at?: string | null
          creator_id?: string | null
          file_name?: string | null
          file_path?: string
          github_sha?: string | null
          id?: string
          last_synced_at?: string | null
          last_vectorized_at?: string | null
          project_id?: string | null
          repository_id?: number | null
          repository_name?: string | null
          updated_at?: string | null
          vector_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "app_documents_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "app_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      app_skills: {
        Row: {
          app_id: string
          created_at: string | null
          id: string
          skill_key: string
        }
        Insert: {
          app_id: string
          created_at?: string | null
          id?: string
          skill_key: string
        }
        Update: {
          app_id?: string
          created_at?: string | null
          id?: string
          skill_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_skills_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "app_skills_skill_key_fkey"
            columns: ["skill_key"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["key"]
          },
        ]
      }
      app_specs: {
        Row: {
          app_id: string
          content: string | null
          created_at: string | null
          creator_id: string
          id: string
          is_current: boolean | null
          spec_type: string
          title: string
          updated_at: string | null
          version: string | null
        }
        Insert: {
          app_id: string
          content?: string | null
          created_at?: string | null
          creator_id: string
          id?: string
          is_current?: boolean | null
          spec_type: string
          title: string
          updated_at?: string | null
          version?: string | null
        }
        Update: {
          app_id?: string
          content?: string | null
          created_at?: string | null
          creator_id?: string
          id?: string
          is_current?: boolean | null
          spec_type?: string
          title?: string
          updated_at?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_specs_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "app_specs_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      app_sync_logs: {
        Row: {
          app_id: string | null
          created_at: string | null
          creator_id: string | null
          document_id: string | null
          error_message: string | null
          id: string
          project_id: string | null
          status: string
          sync_type: string
        }
        Insert: {
          app_id?: string | null
          created_at?: string | null
          creator_id?: string | null
          document_id?: string | null
          error_message?: string | null
          id?: string
          project_id?: string | null
          status: string
          sync_type: string
        }
        Update: {
          app_id?: string | null
          created_at?: string | null
          creator_id?: string | null
          document_id?: string | null
          error_message?: string | null
          id?: string
          project_id?: string | null
          status?: string
          sync_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_sync_logs_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "app_sync_logs_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "app_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "app_sync_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      app_tasks: {
        Row: {
          app_id: string | null
          assigned_to: string | null
          created_at: string | null
          creator_id: string | null
          description: string | null
          due_date: string | null
          id: string
          priority: string
          project_id: string | null
          status: string
          title: string
          updated_at: string | null
        }
        Insert: {
          app_id?: string | null
          assigned_to?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority: string
          project_id?: string | null
          status: string
          title: string
          updated_at?: string | null
        }
        Update: {
          app_id?: string | null
          assigned_to?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string
          project_id?: string | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_tasks_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "app_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      app_updates: {
        Row: {
          app_id: string
          commit_hash: string | null
          committer_email: string | null
          committer_name: string | null
          content: string | null
          created_at: string | null
          id: string
          repository_url: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          app_id: string
          commit_hash?: string | null
          committer_email?: string | null
          committer_name?: string | null
          content?: string | null
          created_at?: string | null
          id?: string
          repository_url?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          app_id?: string
          commit_hash?: string | null
          committer_email?: string | null
          committer_name?: string | null
          content?: string | null
          created_at?: string | null
          id?: string
          repository_url?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_updates_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
        ]
      }
      apps: {
        Row: {
          build_status: string | null
          created_at: string | null
          creator_id: string
          current_step: string | null
          demo_url: string | null
          description: string
          description_md: string | null
          enable_vectorization: boolean | null
          github_installation_id: number | null
          github_repository_id: number | null
          github_repository_name: string | null
          icon_url: string | null
          id: string
          is_public: boolean
          logo_url: string | null
          project_id: string
          screenshot_urls: string[] | null
          settings: Json | null
          slug: string | null
          source_code_url: string | null
          step_progress: string | null
          title: string
          updated_at: string | null
          zip_file_path: string | null
          zip_file_size: number | null
          zip_file_updated_at: string | null
        }
        Insert: {
          build_status?: string | null
          created_at?: string | null
          creator_id?: string
          current_step?: string | null
          demo_url?: string | null
          description: string
          description_md?: string | null
          enable_vectorization?: boolean | null
          github_installation_id?: number | null
          github_repository_id?: number | null
          github_repository_name?: string | null
          icon_url?: string | null
          id?: string
          is_public?: boolean
          logo_url?: string | null
          project_id: string
          screenshot_urls?: string[] | null
          settings?: Json | null
          slug?: string | null
          source_code_url?: string | null
          step_progress?: string | null
          title: string
          updated_at?: string | null
          zip_file_path?: string | null
          zip_file_size?: number | null
          zip_file_updated_at?: string | null
        }
        Update: {
          build_status?: string | null
          created_at?: string | null
          creator_id?: string
          current_step?: string | null
          demo_url?: string | null
          description?: string
          description_md?: string | null
          enable_vectorization?: boolean | null
          github_installation_id?: number | null
          github_repository_id?: number | null
          github_repository_name?: string | null
          icon_url?: string | null
          id?: string
          is_public?: boolean
          logo_url?: string | null
          project_id?: string
          screenshot_urls?: string[] | null
          settings?: Json | null
          slug?: string | null
          source_code_url?: string | null
          step_progress?: string | null
          title?: string
          updated_at?: string | null
          zip_file_path?: string | null
          zip_file_size?: number | null
          zip_file_updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "apps_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "apps_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      bookmarks: {
        Row: {
          created_at: string | null
          id: string
          target_id: string
          target_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          target_id: string
          target_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          target_id?: string
          target_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookmarks_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bundle_items: {
        Row: {
          bundle_id: string
          created_at: string | null
          id: string
          is_required: boolean | null
          product_id: string
          sort_order: number | null
        }
        Insert: {
          bundle_id: string
          created_at?: string | null
          id?: string
          is_required?: boolean | null
          product_id: string
          sort_order?: number | null
        }
        Update: {
          bundle_id?: string
          created_at?: string | null
          id?: string
          is_required?: boolean | null
          product_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "bundle_items_bundle_id_fkey"
            columns: ["bundle_id"]
            isOneToOne: false
            referencedRelation: "product_bundles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bundle_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      bundle_purchases: {
        Row: {
          bundle_id: string
          currency: string | null
          discount_amount: number
          final_amount: number
          id: string
          purchased_at: string | null
          status: string | null
          stripe_payment_intent_id: string | null
          total_amount: number
          user_id: string
        }
        Insert: {
          bundle_id: string
          currency?: string | null
          discount_amount: number
          final_amount: number
          id?: string
          purchased_at?: string | null
          status?: string | null
          stripe_payment_intent_id?: string | null
          total_amount: number
          user_id: string
        }
        Update: {
          bundle_id?: string
          currency?: string | null
          discount_amount?: number
          final_amount?: number
          id?: string
          purchased_at?: string | null
          status?: string | null
          stripe_payment_intent_id?: string | null
          total_amount?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bundle_purchases_bundle_id_fkey"
            columns: ["bundle_id"]
            isOneToOne: false
            referencedRelation: "product_bundles"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          description: string | null
          key: string
          name: string
          order_index: number
        }
        Insert: {
          description?: string | null
          key: string
          name: string
          order_index?: number
        }
        Update: {
          description?: string | null
          key?: string
          name?: string
          order_index?: number
        }
        Relationships: []
      }
      contact_inquiries: {
        Row: {
          admin_response: string | null
          category: string
          created_at: string | null
          id: string
          message: string
          metadata: Json | null
          product_id: string | null
          product_name: string | null
          responded_at: string | null
          responded_by: string | null
          status: string
          subject: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          admin_response?: string | null
          category: string
          created_at?: string | null
          id?: string
          message: string
          metadata?: Json | null
          product_id?: string | null
          product_name?: string | null
          responded_at?: string | null
          responded_by?: string | null
          status?: string
          subject: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          admin_response?: string | null
          category?: string
          created_at?: string | null
          id?: string
          message?: string
          metadata?: Json | null
          product_id?: string | null
          product_name?: string | null
          responded_at?: string | null
          responded_by?: string | null
          status?: string
          subject?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_inquiries_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_inquiries_responded_by_fkey"
            columns: ["responded_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_inquiries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      content_links: {
        Row: {
          created_at: string | null
          from_id: string
          from_table: string
          id: number
          link_type: string
          to_id: string
          to_table: string
        }
        Insert: {
          created_at?: string | null
          from_id: string
          from_table: string
          id?: number
          link_type: string
          to_id: string
          to_table: string
        }
        Update: {
          created_at?: string | null
          from_id?: string
          from_table?: string
          id?: number
          link_type?: string
          to_id?: string
          to_table?: string
        }
        Relationships: []
      }
      content_media_files: {
        Row: {
          created_at: string | null
          id: string
          media_file_id: string
          position: number | null
          record_id: string
          table_name: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          media_file_id: string
          position?: number | null
          record_id: string
          table_name: string
        }
        Update: {
          created_at?: string | null
          id?: string
          media_file_id?: string
          position?: number | null
          record_id?: string
          table_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_media_files_media_file_id_fkey"
            columns: ["media_file_id"]
            isOneToOne: false
            referencedRelation: "media_files"
            referencedColumns: ["id"]
          },
        ]
      }
      course_contents: {
        Row: {
          content: string | null
          course_id: string
          created_at: string | null
          creator_id: string
          estimated_duration_minutes: number | null
          id: string
          is_free: boolean | null
          parent_content_id: string | null
          section_number: number | null
          step_number: number
          title: string
          type: string
          updated_at: string | null
          video_url: string | null
        }
        Insert: {
          content?: string | null
          course_id: string
          created_at?: string | null
          creator_id: string
          estimated_duration_minutes?: number | null
          id?: string
          is_free?: boolean | null
          parent_content_id?: string | null
          section_number?: number | null
          step_number: number
          title: string
          type?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          content?: string | null
          course_id?: string
          created_at?: string | null
          creator_id?: string
          estimated_duration_minutes?: number | null
          id?: string
          is_free?: boolean | null
          parent_content_id?: string | null
          section_number?: number | null
          step_number?: number
          title?: string
          type?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_contents_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_contents_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      course_skills: {
        Row: {
          course_id: string
          created_at: string | null
          id: string
          skill_key: string
        }
        Insert: {
          course_id: string
          created_at?: string | null
          id?: string
          skill_key: string
        }
        Update: {
          course_id?: string
          created_at?: string | null
          id?: string
          skill_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_skills_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_skills_skill_key_fkey"
            columns: ["skill_key"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["key"]
          },
        ]
      }
      courses: {
        Row: {
          created_at: string | null
          creator_id: string
          description: string | null
          id: string
          is_featured: boolean
          is_free: boolean | null
          is_published: boolean | null
          project_id: string
          thumbnail_url: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          creator_id: string
          description?: string | null
          id?: string
          is_featured?: boolean
          is_free?: boolean | null
          is_published?: boolean | null
          project_id: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          creator_id?: string
          description?: string | null
          id?: string
          is_featured?: boolean
          is_free?: boolean | null
          is_published?: boolean | null
          project_id?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courses_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courses_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      development_cancellations: {
        Row: {
          cancelled_at: string | null
          cancelled_by: string
          created_at: string | null
          creator_id: string | null
          id: string
          project_id: string
          reason: string | null
          refund_amount: number | null
          refund_status: string | null
        }
        Insert: {
          cancelled_at?: string | null
          cancelled_by: string
          created_at?: string | null
          creator_id?: string | null
          id?: string
          project_id: string
          reason?: string | null
          refund_amount?: number | null
          refund_status?: string | null
        }
        Update: {
          cancelled_at?: string | null
          cancelled_by?: string
          created_at?: string | null
          creator_id?: string | null
          id?: string
          project_id?: string
          reason?: string | null
          refund_amount?: number | null
          refund_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_cancellations_cancelled_by_fkey"
            columns: ["cancelled_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_cancellations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      development_members: {
        Row: {
          created_at: string | null
          creator_id: string | null
          id: string
          is_active: boolean
          joined_at: string | null
          left_at: string | null
          project_id: string
          role: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          creator_id?: string | null
          id?: string
          is_active?: boolean
          joined_at?: string | null
          left_at?: string | null
          project_id: string
          role: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          creator_id?: string | null
          id?: string
          is_active?: boolean
          joined_at?: string | null
          left_at?: string | null
          project_id?: string
          role?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      development_messages: {
        Row: {
          content: string
          created_at: string | null
          creator_id: string | null
          id: string
          message_type: string
          parent_message_id: string | null
          project_id: string
          task_id: string | null
          updated_at: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          creator_id?: string | null
          id?: string
          message_type?: string
          parent_message_id?: string | null
          project_id: string
          task_id?: string | null
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          creator_id?: string | null
          id?: string
          message_type?: string
          parent_message_id?: string | null
          project_id?: string
          task_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "development_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_messages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_messages_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "development_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      development_notifications: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean | null
          message: string
          notification_type: string
          project_id: string
          title: string
          to_user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          notification_type: string
          project_id: string
          title: string
          to_user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          notification_type?: string
          project_id?: string
          title?: string
          to_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_notifications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_notifications_to_user_id_fkey"
            columns: ["to_user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      development_payouts: {
        Row: {
          calculated_at: string | null
          created_at: string | null
          creator_id: string | null
          developer_id: string
          fee_percentage: number
          gross_amount: number
          id: string
          metadata: Json | null
          net_amount: number
          payout_completed_at: string | null
          payout_processed_at: string | null
          payout_scheduled_at: string | null
          payout_status: string
          platform_fee_amount: number
          project_id: string
          stage_id: number
          stripe_account_id: string | null
          stripe_transfer_id: string | null
          updated_at: string | null
        }
        Insert: {
          calculated_at?: string | null
          created_at?: string | null
          creator_id?: string | null
          developer_id: string
          fee_percentage: number
          gross_amount: number
          id?: string
          metadata?: Json | null
          net_amount: number
          payout_completed_at?: string | null
          payout_processed_at?: string | null
          payout_scheduled_at?: string | null
          payout_status?: string
          platform_fee_amount: number
          project_id: string
          stage_id: number
          stripe_account_id?: string | null
          stripe_transfer_id?: string | null
          updated_at?: string | null
        }
        Update: {
          calculated_at?: string | null
          created_at?: string | null
          creator_id?: string | null
          developer_id?: string
          fee_percentage?: number
          gross_amount?: number
          id?: string
          metadata?: Json | null
          net_amount?: number
          payout_completed_at?: string | null
          payout_processed_at?: string | null
          payout_scheduled_at?: string | null
          payout_status?: string
          platform_fee_amount?: number
          project_id?: string
          stage_id?: number
          stripe_account_id?: string | null
          stripe_transfer_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_payouts_developer_id_fkey"
            columns: ["developer_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_payouts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_payouts_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "m_development_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      development_progress: {
        Row: {
          created_at: string | null
          description: string | null
          github_branch: string | null
          github_commit_hash: string | null
          github_repository_id: string | null
          github_url: string | null
          id: string
          progress_type: string
          project_id: string
          stage_id: number | null
          task_id: string | null
          title: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          github_branch?: string | null
          github_commit_hash?: string | null
          github_repository_id?: string | null
          github_url?: string | null
          id?: string
          progress_type: string
          project_id: string
          stage_id?: number | null
          task_id?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          github_branch?: string | null
          github_commit_hash?: string | null
          github_repository_id?: string | null
          github_url?: string | null
          id?: string
          progress_type?: string
          project_id?: string
          stage_id?: number | null
          task_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_progress_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_progress_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "m_development_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_progress_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "development_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      development_project_features: {
        Row: {
          created_at: string | null
          creator_id: string | null
          feature_id: number
          id: string
          is_required: boolean
          notes: string | null
          project_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          creator_id?: string | null
          feature_id: number
          id?: string
          is_required?: boolean
          notes?: string | null
          project_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          creator_id?: string | null
          feature_id?: number
          id?: string
          is_required?: boolean
          notes?: string | null
          project_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_project_features_feature_id_fkey"
            columns: ["feature_id"]
            isOneToOne: false
            referencedRelation: "m_features"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_project_features_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      development_projects: {
        Row: {
          acceptance_deadline: string | null
          accepted_at: string | null
          budget_max: number
          budget_min: number
          client_fee_percentage: number
          created_at: string | null
          creator_id: string
          current_stage_id: number | null
          deadline_days: number
          description: string
          developer_fee_percentage: number
          display_currency: string
          expected_completion_date: string | null
          id: string
          is_accepted: boolean | null
          is_public: boolean
          original_language: string
          priority_points: string[] | null
          requested_stage_id: number | null
          selected_proposal_id: string | null
          status: string
          title: string
          updated_at: string | null
          usd_exchange_rate: number | null
        }
        Insert: {
          acceptance_deadline?: string | null
          accepted_at?: string | null
          budget_max: number
          budget_min: number
          client_fee_percentage?: number
          created_at?: string | null
          creator_id: string
          current_stage_id?: number | null
          deadline_days: number
          description: string
          developer_fee_percentage?: number
          display_currency?: string
          expected_completion_date?: string | null
          id?: string
          is_accepted?: boolean | null
          is_public?: boolean
          original_language?: string
          priority_points?: string[] | null
          requested_stage_id?: number | null
          selected_proposal_id?: string | null
          status?: string
          title: string
          updated_at?: string | null
          usd_exchange_rate?: number | null
        }
        Update: {
          acceptance_deadline?: string | null
          accepted_at?: string | null
          budget_max?: number
          budget_min?: number
          client_fee_percentage?: number
          created_at?: string | null
          creator_id?: string
          current_stage_id?: number | null
          deadline_days?: number
          description?: string
          developer_fee_percentage?: number
          display_currency?: string
          expected_completion_date?: string | null
          id?: string
          is_accepted?: boolean | null
          is_public?: boolean
          original_language?: string
          priority_points?: string[] | null
          requested_stage_id?: number | null
          selected_proposal_id?: string | null
          status?: string
          title?: string
          updated_at?: string | null
          usd_exchange_rate?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "development_projects_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_projects_current_stage_id_fkey"
            columns: ["current_stage_id"]
            isOneToOne: false
            referencedRelation: "m_development_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_projects_original_language_fkey"
            columns: ["original_language"]
            isOneToOne: false
            referencedRelation: "m_languages"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "development_projects_requested_stage_id_fkey"
            columns: ["requested_stage_id"]
            isOneToOne: false
            referencedRelation: "m_development_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_development_projects_selected_proposal"
            columns: ["selected_proposal_id"]
            isOneToOne: false
            referencedRelation: "development_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      development_proposals: {
        Row: {
          appeal_points: string[] | null
          created_at: string | null
          developer_id: string
          id: string
          project_id: string
          proposed_budget: number
          proposed_deadline: number
          specification: string
          stage_budget: number | null
          stage_deadline: number | null
          stage_id: number | null
          status: string
          updated_at: string | null
        }
        Insert: {
          appeal_points?: string[] | null
          created_at?: string | null
          developer_id: string
          id?: string
          project_id: string
          proposed_budget: number
          proposed_deadline: number
          specification: string
          stage_budget?: number | null
          stage_deadline?: number | null
          stage_id?: number | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          appeal_points?: string[] | null
          created_at?: string | null
          developer_id?: string
          id?: string
          project_id?: string
          proposed_budget?: number
          proposed_deadline?: number
          specification?: string
          stage_budget?: number | null
          stage_deadline?: number | null
          stage_id?: number | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_proposals_developer_id_fkey"
            columns: ["developer_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_proposals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_proposals_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "m_development_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      development_stage_completions: {
        Row: {
          accepted_at: string | null
          completed_at: string | null
          created_at: string | null
          id: string
          is_completed: boolean | null
          project_id: string
          stage_id: number
          updated_at: string | null
        }
        Insert: {
          accepted_at?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          project_id: string
          stage_id: number
          updated_at?: string | null
        }
        Update: {
          accepted_at?: string | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          is_completed?: boolean | null
          project_id?: string
          stage_id?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_stage_completions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_stage_completions_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "m_development_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      development_tasks: {
        Row: {
          completed_at: string | null
          created_at: string | null
          creator_id: string | null
          description: string | null
          estimated_hours: number | null
          id: string
          is_auto_generated: boolean | null
          is_completed: boolean | null
          parent_task_id: string | null
          project_id: string
          proposal_id: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          estimated_hours?: number | null
          id?: string
          is_auto_generated?: boolean | null
          is_completed?: boolean | null
          parent_task_id?: string | null
          project_id: string
          proposal_id?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          estimated_hours?: number | null
          id?: string
          is_auto_generated?: boolean | null
          is_completed?: boolean | null
          parent_task_id?: string | null
          project_id?: string
          proposal_id?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_tasks_parent_task_id_fkey"
            columns: ["parent_task_id"]
            isOneToOne: false
            referencedRelation: "development_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_tasks_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "development_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_patterns: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      discount_stages: {
        Row: {
          created_at: string | null
          discount_type: string
          discount_value: number
          id: string
          is_active: boolean | null
          pattern_id: string
          stage_name: string
          stage_order: number
          threshold_count: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          discount_type: string
          discount_value: number
          id?: string
          is_active?: boolean | null
          pattern_id: string
          stage_name: string
          stage_order: number
          threshold_count: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean | null
          pattern_id?: string
          stage_name?: string
          stage_order?: number
          threshold_count?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discount_stages_pattern_id_fkey"
            columns: ["pattern_id"]
            isOneToOne: false
            referencedRelation: "discount_patterns"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_usage_history: {
        Row: {
          applied_at: string | null
          discount_amount: number
          final_price: number
          id: string
          original_price: number
          pattern_id: string
          payment_intent_id: string | null
          product_id: string
          stage_id: string
          user_id: string | null
        }
        Insert: {
          applied_at?: string | null
          discount_amount: number
          final_price: number
          id?: string
          original_price: number
          pattern_id: string
          payment_intent_id?: string | null
          product_id: string
          stage_id: string
          user_id?: string | null
        }
        Update: {
          applied_at?: string | null
          discount_amount?: number
          final_price?: number
          id?: string
          original_price?: number
          pattern_id?: string
          payment_intent_id?: string | null
          product_id?: string
          stage_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discount_usage_history_pattern_id_fkey"
            columns: ["pattern_id"]
            isOneToOne: false
            referencedRelation: "discount_patterns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_usage_history_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_usage_history_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "discount_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      fb_image_generations: {
        Row: {
          created_at: string | null
          generation_mode: string
          id: string
          is_liked: boolean | null
          model_name: string | null
          prompt: string
          provider: string | null
          tool_name: string | null
          updated_at: string | null
          url: string
          user_id: string | null
          visibility: string | null
        }
        Insert: {
          created_at?: string | null
          generation_mode: string
          id: string
          is_liked?: boolean | null
          model_name?: string | null
          prompt: string
          provider?: string | null
          tool_name?: string | null
          updated_at?: string | null
          url: string
          user_id?: string | null
          visibility?: string | null
        }
        Update: {
          created_at?: string | null
          generation_mode?: string
          id?: string
          is_liked?: boolean | null
          model_name?: string | null
          prompt?: string
          provider?: string | null
          tool_name?: string | null
          updated_at?: string | null
          url?: string
          user_id?: string | null
          visibility?: string | null
        }
        Relationships: []
      }
      fb_image_likes: {
        Row: {
          created_at: string | null
          id: string
          image_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          image_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          image_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fb_image_likes_image_id_fkey"
            columns: ["image_id"]
            isOneToOne: false
            referencedRelation: "fb_image_generations"
            referencedColumns: ["id"]
          },
        ]
      }
      ideas: {
        Row: {
          ai_generated_detail: string
          ai_generated_summary: string
          ai_generated_title: string
          analysis_data: Json | null
          analysis_extended_data: Json | null
          analysis_extended_executed_at: string | null
          analyzed_at: string | null
          created_at: string
          creator_id: string | null
          genre_id: string | null
          has_displayed_streaming: boolean
          id: string
          is_public: boolean
          is_template: boolean
          language_code: string
          original_idea_id: string | null
          project_id: string | null
          updated_at: string
          user_id: string
          user_input: string | null
        }
        Insert: {
          ai_generated_detail: string
          ai_generated_summary: string
          ai_generated_title: string
          analysis_data?: Json | null
          analysis_extended_data?: Json | null
          analysis_extended_executed_at?: string | null
          analyzed_at?: string | null
          created_at?: string
          creator_id?: string | null
          genre_id?: string | null
          has_displayed_streaming?: boolean
          id?: string
          is_public?: boolean
          is_template?: boolean
          language_code?: string
          original_idea_id?: string | null
          project_id?: string | null
          updated_at?: string
          user_id: string
          user_input?: string | null
        }
        Update: {
          ai_generated_detail?: string
          ai_generated_summary?: string
          ai_generated_title?: string
          analysis_data?: Json | null
          analysis_extended_data?: Json | null
          analysis_extended_executed_at?: string | null
          analyzed_at?: string | null
          created_at?: string
          creator_id?: string | null
          genre_id?: string | null
          has_displayed_streaming?: boolean
          id?: string
          is_public?: boolean
          is_template?: boolean
          language_code?: string
          original_idea_id?: string | null
          project_id?: string | null
          updated_at?: string
          user_id?: string
          user_input?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ideas_genre_id_fkey"
            columns: ["genre_id"]
            isOneToOne: false
            referencedRelation: "m_genres"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ideas_original_idea_id_fkey"
            columns: ["original_idea_id"]
            isOneToOne: false
            referencedRelation: "ideas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ideas_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ideas_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_contents: {
        Row: {
          content_id: string
          content_type: string
          created_at: string | null
          knowledge_id: string
          sort_order: number | null
        }
        Insert: {
          content_id: string
          content_type: string
          created_at?: string | null
          knowledge_id: string
          sort_order?: number | null
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string | null
          knowledge_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tip_contents_tip_id_fkey"
            columns: ["knowledge_id"]
            isOneToOne: false
            referencedRelation: "knowledges"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_scenarios: {
        Row: {
          author_id: string
          created_at: string | null
          creator_id: string
          description: string | null
          id: string
          is_public: boolean | null
          slug: string
          title: string
          updated_at: string | null
        }
        Insert: {
          author_id: string
          created_at?: string | null
          creator_id?: string
          description?: string | null
          id?: string
          is_public?: boolean | null
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string
          created_at?: string | null
          creator_id?: string
          description?: string | null
          id?: string
          is_public?: boolean | null
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tip_scenarios_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tip_scenarios_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_skills: {
        Row: {
          created_at: string | null
          knowledge_id: string
          skill_key: string
        }
        Insert: {
          created_at?: string | null
          knowledge_id: string
          skill_key: string
        }
        Update: {
          created_at?: string | null
          knowledge_id?: string
          skill_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_skill_tip"
            columns: ["skill_key"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "fk_tip"
            columns: ["knowledge_id"]
            isOneToOne: false
            referencedRelation: "knowledges"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledges: {
        Row: {
          ai_suggested_themes: Json | null
          content: string
          created_at: string | null
          creator_id: string
          id: string
          is_public: boolean | null
          likes: number | null
          project_id: string | null
          related_question_id: string | null
          scenario_id: string | null
          slug: string
          title: string
          updated_at: string | null
          views: number | null
        }
        Insert: {
          ai_suggested_themes?: Json | null
          content: string
          created_at?: string | null
          creator_id: string
          id?: string
          is_public?: boolean | null
          likes?: number | null
          project_id?: string | null
          related_question_id?: string | null
          scenario_id?: string | null
          slug: string
          title: string
          updated_at?: string | null
          views?: number | null
        }
        Update: {
          ai_suggested_themes?: Json | null
          content?: string
          created_at?: string | null
          creator_id?: string
          id?: string
          is_public?: boolean | null
          likes?: number | null
          project_id?: string | null
          related_question_id?: string | null
          scenario_id?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledges_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tips_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_roadmap_steps: {
        Row: {
          content_id: string | null
          content_type: string
          created_at: string | null
          description: string | null
          estimated_hours: number
          id: string
          is_required: boolean
          learning_roadmap_id: string
          order_index: number
          step_number: number
          title: string
          updated_at: string | null
        }
        Insert: {
          content_id?: string | null
          content_type: string
          created_at?: string | null
          description?: string | null
          estimated_hours?: number
          id?: string
          is_required?: boolean
          learning_roadmap_id: string
          order_index: number
          step_number: number
          title: string
          updated_at?: string | null
        }
        Update: {
          content_id?: string | null
          content_type?: string
          created_at?: string | null
          description?: string | null
          estimated_hours?: number
          id?: string
          is_required?: boolean
          learning_roadmap_id?: string
          order_index?: number
          step_number?: number
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_roadmap_steps_learning_roadmap_id_fkey"
            columns: ["learning_roadmap_id"]
            isOneToOne: false
            referencedRelation: "learning_roadmaps"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_roadmaps: {
        Row: {
          career_outcomes: string[] | null
          category: string
          created_at: string | null
          created_by: string | null
          description: string | null
          difficulty_level: string
          estimated_total_hours: number
          id: string
          is_active: boolean
          is_featured: boolean
          is_free: boolean
          name: string
          prerequisites: string[] | null
          target_audience: string | null
          updated_at: string | null
        }
        Insert: {
          career_outcomes?: string[] | null
          category: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level: string
          estimated_total_hours?: number
          id?: string
          is_active?: boolean
          is_featured?: boolean
          is_free?: boolean
          name: string
          prerequisites?: string[] | null
          target_audience?: string | null
          updated_at?: string | null
        }
        Update: {
          career_outcomes?: string[] | null
          category?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: string
          estimated_total_hours?: number
          id?: string
          is_active?: boolean
          is_featured?: boolean
          is_free?: boolean
          name?: string
          prerequisites?: string[] | null
          target_audience?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_roadmaps_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      likes: {
        Row: {
          created_at: string | null
          id: string
          target_id: string
          target_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          target_id: string
          target_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          target_id?: string
          target_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      live_registrations: {
        Row: {
          attended_at: string | null
          created_at: string | null
          credits_consumed: number | null
          has_subscription: boolean
          id: string
          is_paid: boolean
          live_id: string
          metadata: Json | null
          plan_key: string | null
          status: string
          user_id: string
          user_payment_id: string | null
        }
        Insert: {
          attended_at?: string | null
          created_at?: string | null
          credits_consumed?: number | null
          has_subscription?: boolean
          id?: string
          is_paid?: boolean
          live_id: string
          metadata?: Json | null
          plan_key?: string | null
          status?: string
          user_id: string
          user_payment_id?: string | null
        }
        Update: {
          attended_at?: string | null
          created_at?: string | null
          credits_consumed?: number | null
          has_subscription?: boolean
          id?: string
          is_paid?: boolean
          live_id?: string
          metadata?: Json | null
          plan_key?: string | null
          status?: string
          user_id?: string
          user_payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_registrations_live_id_fkey"
            columns: ["live_id"]
            isOneToOne: false
            referencedRelation: "lives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_registrations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_registrations_user_payment_id_fkey"
            columns: ["user_payment_id"]
            isOneToOne: false
            referencedRelation: "user_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      live_skills: {
        Row: {
          created_at: string | null
          live_id: string
          skill_key: string
        }
        Insert: {
          created_at?: string | null
          live_id: string
          skill_key: string
        }
        Update: {
          created_at?: string | null
          live_id?: string
          skill_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_live"
            columns: ["live_id"]
            isOneToOne: false
            referencedRelation: "lives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_skill_live"
            columns: ["skill_key"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["key"]
          },
        ]
      }
      lives: {
        Row: {
          cover_image_url: string | null
          created_at: string | null
          creator_id: string | null
          description: string
          duration_minutes: number | null
          host_id: string
          id: string
          is_public: boolean
          is_registerable: boolean
          likes: number | null
          live_url: string | null
          max_participants: number | null
          registration_deadline: string | null
          registration_required: boolean | null
          scheduled_at: string | null
          slug: string
          title: string
          updated_at: string | null
          views: number | null
        }
        Insert: {
          cover_image_url?: string | null
          created_at?: string | null
          creator_id?: string | null
          description: string
          duration_minutes?: number | null
          host_id: string
          id?: string
          is_public?: boolean
          is_registerable?: boolean
          likes?: number | null
          live_url?: string | null
          max_participants?: number | null
          registration_deadline?: string | null
          registration_required?: boolean | null
          scheduled_at?: string | null
          slug: string
          title: string
          updated_at?: string | null
          views?: number | null
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string
          duration_minutes?: number | null
          host_id?: string
          id?: string
          is_public?: boolean
          is_registerable?: boolean
          likes?: number | null
          live_url?: string | null
          max_participants?: number | null
          registration_deadline?: string | null
          registration_required?: boolean | null
          scheduled_at?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lives_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lives_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      m_coupons: {
        Row: {
          applicable_billing: string[]
          applicable_plans: string[]
          code: string
          created_at: string | null
          description: string | null
          discount_type: string
          discount_value: number
          id: string
          is_active: boolean | null
          is_test: boolean | null
          max_usage_per_user: number | null
          name: string
          note: string | null
          stripe_coupon_id: string | null
          updated_at: string | null
          usage_count: number | null
          usage_limit: number | null
          valid_from: string | null
          valid_until: string | null
        }
        Insert: {
          applicable_billing?: string[]
          applicable_plans?: string[]
          code: string
          created_at?: string | null
          description?: string | null
          discount_type: string
          discount_value: number
          id?: string
          is_active?: boolean | null
          is_test?: boolean | null
          max_usage_per_user?: number | null
          name: string
          note?: string | null
          stripe_coupon_id?: string | null
          updated_at?: string | null
          usage_count?: number | null
          usage_limit?: number | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          applicable_billing?: string[]
          applicable_plans?: string[]
          code?: string
          created_at?: string | null
          description?: string | null
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean | null
          is_test?: boolean | null
          max_usage_per_user?: number | null
          name?: string
          note?: string | null
          stripe_coupon_id?: string | null
          updated_at?: string | null
          usage_count?: number | null
          usage_limit?: number | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      m_development_stages: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number
          id: number
          name: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order: number
          id: number
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number
          id?: number
          name?: string
        }
        Relationships: []
      }
      m_features: {
        Row: {
          category: string
          code: string
          created_at: string | null
          description_en: string | null
          description_ja: string | null
          display_order: number
          id: number
          is_active: boolean
          name_en: string
          name_ja: string
        }
        Insert: {
          category: string
          code: string
          created_at?: string | null
          description_en?: string | null
          description_ja?: string | null
          display_order: number
          id: number
          is_active?: boolean
          name_en: string
          name_ja: string
        }
        Update: {
          category?: string
          code?: string
          created_at?: string | null
          description_en?: string | null
          description_ja?: string | null
          display_order?: number
          id?: number
          is_active?: boolean
          name_en?: string
          name_ja?: string
        }
        Relationships: []
      }
      m_genres: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      m_languages: {
        Row: {
          code: string
          created_at: string | null
          id: number
          is_active: boolean
          name: string
          native_name: string
        }
        Insert: {
          code: string
          created_at?: string | null
          id: number
          is_active?: boolean
          name: string
          native_name: string
        }
        Update: {
          code?: string
          created_at?: string | null
          id?: number
          is_active?: boolean
          name?: string
          native_name?: string
        }
        Relationships: []
      }
      m_plans: {
        Row: {
          billing_interval: string | null
          created_at: string | null
          creator: string | null
          credit_limits: number
          currency: string | null
          daily_credits: number
          description: string | null
          initial_credits: number
          is_active: boolean | null
          key: string
          monthly_price_yen: number
          name: string
          sort_order: number | null
          stripe_price_id_monthly_prod: string | null
          stripe_price_id_monthly_test: string | null
          stripe_price_id_yearly_prod: string | null
          stripe_price_id_yearly_test: string | null
          trial_days: number | null
          yearly_price_yen: number | null
        }
        Insert: {
          billing_interval?: string | null
          created_at?: string | null
          creator?: string | null
          credit_limits?: number
          currency?: string | null
          daily_credits?: number
          description?: string | null
          initial_credits?: number
          is_active?: boolean | null
          key: string
          monthly_price_yen: number
          name: string
          sort_order?: number | null
          stripe_price_id_monthly_prod?: string | null
          stripe_price_id_monthly_test?: string | null
          stripe_price_id_yearly_prod?: string | null
          stripe_price_id_yearly_test?: string | null
          trial_days?: number | null
          yearly_price_yen?: number | null
        }
        Update: {
          billing_interval?: string | null
          created_at?: string | null
          creator?: string | null
          credit_limits?: number
          currency?: string | null
          daily_credits?: number
          description?: string | null
          initial_credits?: number
          is_active?: boolean | null
          key?: string
          monthly_price_yen?: number
          name?: string
          sort_order?: number | null
          stripe_price_id_monthly_prod?: string | null
          stripe_price_id_monthly_test?: string | null
          stripe_price_id_yearly_prod?: string | null
          stripe_price_id_yearly_test?: string | null
          trial_days?: number | null
          yearly_price_yen?: number | null
        }
        Relationships: []
      }
      m_platforms: {
        Row: {
          created_at: string | null
          description: string | null
          display_name: string
          icon_url: string | null
          id: string
          is_active: boolean | null
          name: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          display_name: string
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_name?: string
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      m_priority_points: {
        Row: {
          code: string
          created_at: string | null
          description_en: string | null
          description_ja: string | null
          display_order: number
          id: number
          is_active: boolean
          name_en: string
          name_ja: string
        }
        Insert: {
          code: string
          created_at?: string | null
          description_en?: string | null
          description_ja?: string | null
          display_order: number
          id: number
          is_active?: boolean
          name_en: string
          name_ja: string
        }
        Update: {
          code?: string
          created_at?: string | null
          description_en?: string | null
          description_ja?: string | null
          display_order?: number
          id?: number
          is_active?: boolean
          name_en?: string
          name_ja?: string
        }
        Relationships: []
      }
      m_project_permission_levels: {
        Row: {
          display_name: string
          key: string
          order_index: number
        }
        Insert: {
          display_name: string
          key: string
          order_index: number
        }
        Update: {
          display_name?: string
          key?: string
          order_index?: number
        }
        Relationships: []
      }
      m_recruitment_types: {
        Row: {
          created_at: string | null
          default_credit_cost: number | null
          description: string | null
          display_order: number | null
          is_active: boolean | null
          key: string
          name_en: string
          name_ja: string
          required_deliverable: string
        }
        Insert: {
          created_at?: string | null
          default_credit_cost?: number | null
          description?: string | null
          display_order?: number | null
          is_active?: boolean | null
          key: string
          name_en: string
          name_ja: string
          required_deliverable: string
        }
        Update: {
          created_at?: string | null
          default_credit_cost?: number | null
          description?: string | null
          display_order?: number | null
          is_active?: boolean | null
          key?: string
          name_en?: string
          name_ja?: string
          required_deliverable?: string
        }
        Relationships: []
      }
      m_roles: {
        Row: {
          created_at: string | null
          description: string | null
          key: string
          role_name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          key: string
          role_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          key?: string
          role_name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      m_stages: {
        Row: {
          created_at: string | null
          description: string | null
          id: number
          name: string
          order_index: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: number
          name: string
          order_index: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: number
          name?: string
          order_index?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      m_steps: {
        Row: {
          action_prompt_nouse: string | null
          description: string | null
          key: string
          next_step: string | null
          order_no: number
          parent_step: string | null
          process_type: string
          step_name: string
          system_action: string
          user_action: boolean
        }
        Insert: {
          action_prompt_nouse?: string | null
          description?: string | null
          key: string
          next_step?: string | null
          order_no: number
          parent_step?: string | null
          process_type?: string
          step_name: string
          system_action: string
          user_action?: boolean
        }
        Update: {
          action_prompt_nouse?: string | null
          description?: string | null
          key?: string
          next_step?: string | null
          order_no?: number
          parent_step?: string | null
          process_type?: string
          step_name?: string
          system_action?: string
          user_action?: boolean
        }
        Relationships: []
      }
      media_files: {
        Row: {
          created_at: string | null
          creator_id: string
          file_name: string
          file_size: number
          file_type: string
          id: string
          mime_type: string
          storage_path: string
        }
        Insert: {
          created_at?: string | null
          creator_id: string
          file_name: string
          file_size: number
          file_type: string
          id?: string
          mime_type: string
          storage_path: string
        }
        Update: {
          created_at?: string | null
          creator_id?: string
          file_name?: string
          file_size?: number
          file_type?: string
          id?: string
          mime_type?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "media_files_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      member_applications: {
        Row: {
          accepted_at: string | null
          applicant_id: string
          applied_at: string | null
          id: string
          message: string
          recruitment_id: string
          reviewed_at: string | null
          status: string | null
        }
        Insert: {
          accepted_at?: string | null
          applicant_id: string
          applied_at?: string | null
          id?: string
          message: string
          recruitment_id: string
          reviewed_at?: string | null
          status?: string | null
        }
        Update: {
          accepted_at?: string | null
          applicant_id?: string
          applied_at?: string | null
          id?: string
          message?: string
          recruitment_id?: string
          reviewed_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "member_applications_applicant_id_fkey"
            columns: ["applicant_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_applications_recruitment_id_fkey"
            columns: ["recruitment_id"]
            isOneToOne: false
            referencedRelation: "member_recruitments"
            referencedColumns: ["id"]
          },
        ]
      }
      member_recruitments: {
        Row: {
          amount_yen: number | null
          contract_end_date: string | null
          created_at: string | null
          description: string
          id: string
          is_mentor: boolean
          max_applicants: number | null
          owner_id: string
          payment_type: string
          project_id: string
          recruitment_type: string
          required_skills: string[] | null
          scheduled_end_date: string | null
          status: string | null
          title: string
          to_repayment: boolean
          updated_at: string | null
        }
        Insert: {
          amount_yen?: number | null
          contract_end_date?: string | null
          created_at?: string | null
          description: string
          id?: string
          is_mentor?: boolean
          max_applicants?: number | null
          owner_id: string
          payment_type: string
          project_id: string
          recruitment_type?: string
          required_skills?: string[] | null
          scheduled_end_date?: string | null
          status?: string | null
          title: string
          to_repayment?: boolean
          updated_at?: string | null
        }
        Update: {
          amount_yen?: number | null
          contract_end_date?: string | null
          created_at?: string | null
          description?: string
          id?: string
          is_mentor?: boolean
          max_applicants?: number | null
          owner_id?: string
          payment_type?: string
          project_id?: string
          recruitment_type?: string
          required_skills?: string[] | null
          scheduled_end_date?: string | null
          status?: string | null
          title?: string
          to_repayment?: boolean
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "member_recruitments_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_recruitments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_history: {
        Row: {
          created_at: string | null
          error_message: string | null
          id: string
          metadata: Json | null
          recipient_email: string
          sent_at: string | null
          status: string
          subject: string
          template_id: string
          template_name: string
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email: string
          sent_at?: string | null
          status?: string
          subject: string
          template_id: string
          template_name: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email?: string
          sent_at?: string | null
          status?: string
          subject?: string
          template_id?: string
          template_name?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_settings: {
        Row: {
          created_at: string | null
          download_notifications: boolean
          email_notifications: boolean
          id: string
          inquiry_notifications: boolean
          license_notifications: boolean
          product_update_notifications: boolean
          purchase_notifications: boolean
          quote_notifications: boolean
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          download_notifications?: boolean
          email_notifications?: boolean
          id?: string
          inquiry_notifications?: boolean
          license_notifications?: boolean
          product_update_notifications?: boolean
          purchase_notifications?: boolean
          quote_notifications?: boolean
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          download_notifications?: boolean
          email_notifications?: boolean
          id?: string
          inquiry_notifications?: boolean
          license_notifications?: boolean
          product_update_notifications?: boolean
          purchase_notifications?: boolean
          quote_notifications?: boolean
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_settings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_templates: {
        Row: {
          created_at: string | null
          html_content: string
          id: string
          is_active: boolean
          subject: string
          template_name: string
          template_type: string
          text_content: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          html_content: string
          id?: string
          is_active?: boolean
          subject: string
          template_name: string
          template_type: string
          text_content?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          html_content?: string
          id?: string
          is_active?: boolean
          subject?: string
          template_name?: string
          template_type?: string
          text_content?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          html_body: string
          id: string
          is_sent: boolean | null
          scheduled_send_time: string | null
          sent_at: string | null
          subject: string
          to_admin: boolean
          to_user_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          html_body: string
          id?: string
          is_sent?: boolean | null
          scheduled_send_time?: string | null
          sent_at?: string | null
          subject: string
          to_admin?: boolean
          to_user_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          html_body?: string
          id?: string
          is_sent?: boolean | null
          scheduled_send_time?: string | null
          sent_at?: string | null
          subject?: string
          to_admin?: boolean
          to_user_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_to_user_id_fkey"
            columns: ["to_user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          content: string | null
          course_id: string | null
          created_at: string | null
          creator_id: string | null
          id: string
          image_urls: string[] | null
          parent_post_id: string | null
          post_type: string
          project_id: string
          status_change: string | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          content?: string | null
          course_id?: string | null
          created_at?: string | null
          creator_id?: string | null
          id?: string
          image_urls?: string[] | null
          parent_post_id?: string | null
          post_type: string
          project_id: string
          status_change?: string | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          content?: string | null
          course_id?: string | null
          created_at?: string | null
          creator_id?: string | null
          id?: string
          image_urls?: string[] | null
          parent_post_id?: string | null
          post_type?: string
          project_id?: string
          status_change?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "posts_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_parent_post_id_fkey"
            columns: ["parent_post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_bundles: {
        Row: {
          bundle_type: string
          created_at: string | null
          description: string | null
          discount_type: string
          discount_value: number
          id: string
          is_active: boolean | null
          max_discount_amount: number | null
          name: string
          sort_order: number | null
          updated_at: string | null
          valid_from: string
          valid_until: string | null
        }
        Insert: {
          bundle_type: string
          created_at?: string | null
          description?: string | null
          discount_type: string
          discount_value: number
          id?: string
          is_active?: boolean | null
          max_discount_amount?: number | null
          name: string
          sort_order?: number | null
          updated_at?: string | null
          valid_from: string
          valid_until?: string | null
        }
        Update: {
          bundle_type?: string
          created_at?: string | null
          description?: string | null
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean | null
          max_discount_amount?: number | null
          name?: string
          sort_order?: number | null
          updated_at?: string | null
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: []
      }
      product_discount_applications: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          pattern_id: string
          product_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          pattern_id: string
          product_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          pattern_id?: string
          product_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_discount_applications_pattern_id_fkey"
            columns: ["pattern_id"]
            isOneToOne: false
            referencedRelation: "discount_patterns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_discount_applications_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_platform_types: {
        Row: {
          created_at: string | null
          download_password: string | null
          download_url: string | null
          expires_at: string | null
          id: string
          is_available: boolean | null
          platform_id: string
          product_id: string
          project_url: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          download_password?: string | null
          download_url?: string | null
          expires_at?: string | null
          id?: string
          is_available?: boolean | null
          platform_id: string
          product_id: string
          project_url?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          download_password?: string | null
          download_url?: string | null
          expires_at?: string | null
          id?: string
          is_available?: boolean | null
          platform_id?: string
          product_id?: string
          project_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_platform_types_platform_id_fkey"
            columns: ["platform_id"]
            isOneToOne: false
            referencedRelation: "m_platforms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_platform_types_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_purchases: {
        Row: {
          coupon_id: string | null
          currency: string | null
          download_count: number | null
          expires_at: string | null
          final_amount: number | null
          id: string
          is_paid: boolean
          license_key: string | null
          max_downloads: number | null
          original_amount: number
          paid_amount: number
          paid_at: string | null
          product_id: string
          purchased_at: string | null
          status: string | null
          stripe_payment_intent_id: string | null
          user_id: string
        }
        Insert: {
          coupon_id?: string | null
          currency?: string | null
          download_count?: number | null
          expires_at?: string | null
          final_amount?: number | null
          id?: string
          is_paid?: boolean
          license_key?: string | null
          max_downloads?: number | null
          original_amount: number
          paid_amount: number
          paid_at?: string | null
          product_id: string
          purchased_at?: string | null
          status?: string | null
          stripe_payment_intent_id?: string | null
          user_id: string
        }
        Update: {
          coupon_id?: string | null
          currency?: string | null
          download_count?: number | null
          expires_at?: string | null
          final_amount?: number | null
          id?: string
          is_paid?: boolean
          license_key?: string | null
          max_downloads?: number | null
          original_amount?: number
          paid_amount?: number
          paid_at?: string | null
          product_id?: string
          purchased_at?: string | null
          status?: string | null
          stripe_payment_intent_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_purchases_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "m_coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_purchases_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_purchases_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      product_secret_files: {
        Row: {
          content_type: string | null
          created_at: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          product_id: string
          sort_order: number | null
        }
        Insert: {
          content_type?: string | null
          created_at?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          product_id: string
          sort_order?: number | null
        }
        Update: {
          content_type?: string | null
          created_at?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          product_id?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "product_secret_files_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          created_at: string | null
          currency: string
          demo_url: string | null
          description: string | null
          genre_id: string | null
          id: string
          is_featured: boolean | null
          is_official: boolean | null
          is_only_inquire: boolean
          max_sales_count: number | null
          name: string
          owner_id: string
          preview_images: string[] | null
          price: number
          product_type: string
          review_completed_at: string | null
          reviewed_by: string | null
          sales_end_date: string | null
          sales_start_date: string | null
          service_period_days: number | null
          slug: string | null
          sort_order: number | null
          status: string | null
          summary: string | null
          tags: string[] | null
          updated_at: string | null
          version: string
        }
        Insert: {
          created_at?: string | null
          currency?: string
          demo_url?: string | null
          description?: string | null
          genre_id?: string | null
          id?: string
          is_featured?: boolean | null
          is_official?: boolean | null
          is_only_inquire?: boolean
          max_sales_count?: number | null
          name: string
          owner_id?: string
          preview_images?: string[] | null
          price: number
          product_type: string
          review_completed_at?: string | null
          reviewed_by?: string | null
          sales_end_date?: string | null
          sales_start_date?: string | null
          service_period_days?: number | null
          slug?: string | null
          sort_order?: number | null
          status?: string | null
          summary?: string | null
          tags?: string[] | null
          updated_at?: string | null
          version?: string
        }
        Update: {
          created_at?: string | null
          currency?: string
          demo_url?: string | null
          description?: string | null
          genre_id?: string | null
          id?: string
          is_featured?: boolean | null
          is_official?: boolean | null
          is_only_inquire?: boolean
          max_sales_count?: number | null
          name?: string
          owner_id?: string
          preview_images?: string[] | null
          price?: number
          product_type?: string
          review_completed_at?: string | null
          reviewed_by?: string | null
          sales_end_date?: string | null
          sales_start_date?: string | null
          service_period_days?: number | null
          slug?: string | null
          sort_order?: number | null
          status?: string | null
          summary?: string | null
          tags?: string[] | null
          updated_at?: string | null
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_genre_id_fkey"
            columns: ["genre_id"]
            isOneToOne: false
            referencedRelation: "m_genres"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_attributes: {
        Row: {
          description: string | null
          key: string
          name: string
          required: boolean
          type: string
          unit: string | null
        }
        Insert: {
          description?: string | null
          key: string
          name: string
          required?: boolean
          type: string
          unit?: string | null
        }
        Update: {
          description?: string | null
          key?: string
          name?: string
          required?: boolean
          type?: string
          unit?: string | null
        }
        Relationships: []
      }
      project_activities: {
        Row: {
          activity_subtype: string | null
          activity_type: string
          created_at: string | null
          description: string | null
          id: string
          ip_address: unknown | null
          metadata: Json | null
          project_id: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          activity_subtype?: string | null
          activity_type: string
          created_at?: string | null
          description?: string | null
          id?: string
          ip_address?: unknown | null
          metadata?: Json | null
          project_id: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          activity_subtype?: string | null
          activity_type?: string
          created_at?: string | null
          description?: string | null
          id?: string
          ip_address?: unknown | null
          metadata?: Json | null
          project_id?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_activities_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_activities_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      project_application_evaluations: {
        Row: {
          application_id: string
          communication_score: number | null
          conditions: string | null
          created_at: string | null
          creativity_score: number | null
          deadline_score: number | null
          decision_reason: string | null
          evaluation_type: string
          evaluator_id: string
          feedback_comment: string | null
          hiring_decision: string | null
          id: string
          interview_date: string | null
          interview_notes: string | null
          is_final_decision: boolean | null
          overall_score: number | null
          technical_score: number | null
          updated_at: string | null
        }
        Insert: {
          application_id: string
          communication_score?: number | null
          conditions?: string | null
          created_at?: string | null
          creativity_score?: number | null
          deadline_score?: number | null
          decision_reason?: string | null
          evaluation_type?: string
          evaluator_id: string
          feedback_comment?: string | null
          hiring_decision?: string | null
          id?: string
          interview_date?: string | null
          interview_notes?: string | null
          is_final_decision?: boolean | null
          overall_score?: number | null
          technical_score?: number | null
          updated_at?: string | null
        }
        Update: {
          application_id?: string
          communication_score?: number | null
          conditions?: string | null
          created_at?: string | null
          creativity_score?: number | null
          deadline_score?: number | null
          decision_reason?: string | null
          evaluation_type?: string
          evaluator_id?: string
          feedback_comment?: string | null
          hiring_decision?: string | null
          id?: string
          interview_date?: string | null
          interview_notes?: string | null
          is_final_decision?: boolean | null
          overall_score?: number | null
          technical_score?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_application_evaluations_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "project_implementation_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_application_evaluations_evaluator_id_fkey"
            columns: ["evaluator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      project_code_spec_links: {
        Row: {
          branch_name: string | null
          code_type: string
          commit_hash: string | null
          created_at: string | null
          file_path: string | null
          id: string
          implementation_status: string | null
          project_id: string
          repository_url: string | null
          spec_id: string | null
          updated_at: string | null
        }
        Insert: {
          branch_name?: string | null
          code_type: string
          commit_hash?: string | null
          created_at?: string | null
          file_path?: string | null
          id?: string
          implementation_status?: string | null
          project_id: string
          repository_url?: string | null
          spec_id?: string | null
          updated_at?: string | null
        }
        Update: {
          branch_name?: string | null
          code_type?: string
          commit_hash?: string | null
          created_at?: string | null
          file_path?: string | null
          id?: string
          implementation_status?: string | null
          project_id?: string
          repository_url?: string | null
          spec_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_code_spec_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_code_spec_links_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "project_specs"
            referencedColumns: ["id"]
          },
        ]
      }
      project_comments: {
        Row: {
          comment_text: string
          created_at: string | null
          id: string
          project_id: string | null
          project_update_id: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          comment_text: string
          created_at?: string | null
          id?: string
          project_id?: string | null
          project_update_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          comment_text?: string
          created_at?: string | null
          id?: string
          project_id?: string | null
          project_update_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_comments_project_update_id_fkey"
            columns: ["project_update_id"]
            isOneToOne: false
            referencedRelation: "project_updates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_comments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      project_contents: {
        Row: {
          content_data: Json
          created_at: string | null
          id: string
          is_current: boolean | null
          process_type: string | null
          project_id: string
          step_key: string
          updated_at: string | null
          version: number | null
        }
        Insert: {
          content_data: Json
          created_at?: string | null
          id?: string
          is_current?: boolean | null
          process_type?: string | null
          project_id: string
          step_key: string
          updated_at?: string | null
          version?: number | null
        }
        Update: {
          content_data?: Json
          created_at?: string | null
          id?: string
          is_current?: boolean | null
          process_type?: string | null
          project_id?: string
          step_key?: string
          updated_at?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "project_contents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_contents_step_key_fkey"
            columns: ["step_key", "process_type"]
            isOneToOne: false
            referencedRelation: "m_steps"
            referencedColumns: ["key", "process_type"]
          },
        ]
      }
      project_contributor_plans: {
        Row: {
          contributor_id: string
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          plan_key: string
          project_id: string
          stripe_connect_account_id: string | null
          updated_at: string | null
        }
        Insert: {
          contributor_id: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          plan_key: string
          project_id: string
          stripe_connect_account_id?: string | null
          updated_at?: string | null
        }
        Update: {
          contributor_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          plan_key?: string
          project_id?: string
          stripe_connect_account_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_contributor_plans_contributor_id_fkey"
            columns: ["contributor_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_contributor_plans_plan_key_fkey"
            columns: ["plan_key"]
            isOneToOne: false
            referencedRelation: "m_plans"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "project_contributor_plans_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_contributors: {
        Row: {
          contributor_id: string
          created_at: string | null
          id: string
          is_active: boolean | null
          plan_key: string
          project_id: string
          stripe_connect_account_id: string | null
          updated_at: string | null
        }
        Insert: {
          contributor_id: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          plan_key: string
          project_id: string
          stripe_connect_account_id?: string | null
          updated_at?: string | null
        }
        Update: {
          contributor_id?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          plan_key?: string
          project_id?: string
          stripe_connect_account_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_contributors_plan_key_fkey"
            columns: ["plan_key"]
            isOneToOne: false
            referencedRelation: "m_plans"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "project_contributors_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_idea_upvotes: {
        Row: {
          created_at: string
          id: string
          project_id: string
          project_idea_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          project_id: string
          project_idea_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          project_id?: string
          project_idea_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_idea_upvotes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_idea_upvotes_project_idea_id_fkey"
            columns: ["project_idea_id"]
            isOneToOne: false
            referencedRelation: "project_ideas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_idea_upvotes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      project_ideas: {
        Row: {
          agent_key: string | null
          ai_generated_detail: string
          ai_generated_summary: string
          ai_generated_title: string
          created_at: string
          id: string
          is_active: boolean | null
          language_code: string
          project_id: string
          updated_at: string
          upvotes: number
          user_id: string
          user_input: string | null
        }
        Insert: {
          agent_key?: string | null
          ai_generated_detail: string
          ai_generated_summary: string
          ai_generated_title: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          language_code?: string
          project_id: string
          updated_at?: string
          upvotes?: number
          user_id: string
          user_input?: string | null
        }
        Update: {
          agent_key?: string | null
          ai_generated_detail?: string
          ai_generated_summary?: string
          ai_generated_title?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          language_code?: string
          project_id?: string
          updated_at?: string
          upvotes?: number
          user_id?: string
          user_input?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_ideas_agent_key_fkey"
            columns: ["agent_key"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "project_ideas_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_ideas_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      project_implementation_applications: {
        Row: {
          applicant_id: string
          author_comment: string | null
          created_at: string | null
          deliverable_type: string | null
          deliverable_url: string | null
          description: string
          id: string
          is_ongoing_development: boolean | null
          project_member_id: string | null
          request_id: string
          selected_at: string | null
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          applicant_id: string
          author_comment?: string | null
          created_at?: string | null
          deliverable_type?: string | null
          deliverable_url?: string | null
          description: string
          id?: string
          is_ongoing_development?: boolean | null
          project_member_id?: string | null
          request_id: string
          selected_at?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          applicant_id?: string
          author_comment?: string | null
          created_at?: string | null
          deliverable_type?: string | null
          deliverable_url?: string | null
          description?: string
          id?: string
          is_ongoing_development?: boolean | null
          project_member_id?: string | null
          request_id?: string
          selected_at?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_applications_project_member_fkey"
            columns: ["project_member_id"]
            isOneToOne: false
            referencedRelation: "project_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_implementation_applications_applicant_id_fkey"
            columns: ["applicant_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_implementation_applications_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "project_implementation_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      project_implementation_requests: {
        Row: {
          application_count: number | null
          budget_yen: number | null
          created_at: string | null
          credit_cost: number | null
          deadline: string | null
          description: string
          id: string
          max_applications: number | null
          project_id: string
          recruitment_type: string
          requirements: string | null
          status: string | null
          target_audience: string | null
          title: string
          updated_at: string | null
          view_count: number | null
        }
        Insert: {
          application_count?: number | null
          budget_yen?: number | null
          created_at?: string | null
          credit_cost?: number | null
          deadline?: string | null
          description: string
          id?: string
          max_applications?: number | null
          project_id: string
          recruitment_type?: string
          requirements?: string | null
          status?: string | null
          target_audience?: string | null
          title: string
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          application_count?: number | null
          budget_yen?: number | null
          created_at?: string | null
          credit_cost?: number | null
          deadline?: string | null
          description?: string
          id?: string
          max_applications?: number | null
          project_id?: string
          recruitment_type?: string
          requirements?: string | null
          status?: string | null
          target_audience?: string | null
          title?: string
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "project_implementation_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_implementation_requests_recruitment_type_fkey"
            columns: ["recruitment_type"]
            isOneToOne: false
            referencedRelation: "m_recruitment_types"
            referencedColumns: ["key"]
          },
        ]
      }
      project_members: {
        Row: {
          id: string
          joined_at: string
          metadata: Json | null
          permissions: Json | null
          project_id: string
          role: string
          status: string
          user_id: string
        }
        Insert: {
          id?: string
          joined_at?: string
          metadata?: Json | null
          permissions?: Json | null
          project_id: string
          role?: string
          status?: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          metadata?: Json | null
          permissions?: Json | null
          project_id?: string
          role?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_members_role_fkey"
            columns: ["role"]
            isOneToOne: false
            referencedRelation: "m_roles"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "project_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      project_messages: {
        Row: {
          created_at: string | null
          id: string
          is_approved: boolean | null
          is_marked: boolean | null
          is_read: boolean | null
          is_support_post: boolean | null
          message: string
          parent_message_id: string | null
          project_id: string
          recipient_id: string | null
          sender_id: string | null
          task_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_marked?: boolean | null
          is_read?: boolean | null
          is_support_post?: boolean | null
          message: string
          parent_message_id?: string | null
          project_id: string
          recipient_id?: string | null
          sender_id?: string | null
          task_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_marked?: boolean | null
          is_read?: boolean | null
          is_support_post?: boolean | null
          message?: string
          parent_message_id?: string | null
          project_id?: string
          recipient_id?: string | null
          sender_id?: string | null
          task_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "project_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_messages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_messages_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_messages_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "project_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      project_metadata: {
        Row: {
          created_at: string | null
          id: string
          metadata_data: Json
          metadata_type: string
          project_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          metadata_data: Json
          metadata_type: string
          project_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          metadata_data?: Json
          metadata_type?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_metadata_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_plans: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          plan_key: string
          project_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          plan_key: string
          project_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          plan_key?: string
          project_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_plans_plan_key_fkey"
            columns: ["plan_key"]
            isOneToOne: false
            referencedRelation: "m_plans"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "project_plans_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_proposal_reviews: {
        Row: {
          comment: string | null
          created_at: string | null
          developer_id: string | null
          evaluator_id: string | null
          id: string
          points: number
          project_proposal_id: string | null
        }
        Insert: {
          comment?: string | null
          created_at?: string | null
          developer_id?: string | null
          evaluator_id?: string | null
          id?: string
          points: number
          project_proposal_id?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          developer_id?: string | null
          evaluator_id?: string | null
          id?: string
          points?: number
          project_proposal_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_proposal_reviews_developer_id_fkey"
            columns: ["developer_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_proposal_reviews_evaluator_id_fkey"
            columns: ["evaluator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_proposal_reviews_project_proposal_id_fkey"
            columns: ["project_proposal_id"]
            isOneToOne: false
            referencedRelation: "project_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      project_proposals: {
        Row: {
          created_at: string | null
          developer_id: string | null
          final_app_url: string | null
          github_url: string | null
          id: string
          project_id: string | null
          proposal_text: string | null
          proposed_amount: number
          prototype_url: string | null
          status: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          developer_id?: string | null
          final_app_url?: string | null
          github_url?: string | null
          id?: string
          project_id?: string | null
          proposal_text?: string | null
          proposed_amount: number
          prototype_url?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          developer_id?: string | null
          final_app_url?: string | null
          github_url?: string | null
          id?: string
          project_id?: string | null
          proposal_text?: string | null
          proposed_amount?: number
          prototype_url?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_proposals_developer_id_fkey"
            columns: ["developer_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_proposals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_settings: {
        Row: {
          allow_support_members: boolean
          allow_support_posts: boolean
          contributor_reward_rate: number
          created_at: string | null
          enable_rewards: boolean
          feature_permissions: Json
          id: string
          is_public: boolean
          max_management_members: number
          max_support_members: number
          max_support_posts_per_day: number
          project_id: string
          reward_rate: number
          support_post_approval: boolean
          updated_at: string | null
        }
        Insert: {
          allow_support_members?: boolean
          allow_support_posts?: boolean
          contributor_reward_rate?: number
          created_at?: string | null
          enable_rewards?: boolean
          feature_permissions?: Json
          id?: string
          is_public?: boolean
          max_management_members?: number
          max_support_members?: number
          max_support_posts_per_day?: number
          project_id: string
          reward_rate?: number
          support_post_approval?: boolean
          updated_at?: string | null
        }
        Update: {
          allow_support_members?: boolean
          allow_support_posts?: boolean
          contributor_reward_rate?: number
          created_at?: string | null
          enable_rewards?: boolean
          feature_permissions?: Json
          id?: string
          is_public?: boolean
          max_management_members?: number
          max_support_members?: number
          max_support_posts_per_day?: number
          project_id?: string
          reward_rate?: number
          support_post_approval?: boolean
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_settings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_spec_change_requests: {
        Row: {
          actual_effort_hours: number | null
          approved_at: string | null
          approved_by: string | null
          assigned_to: string | null
          change_type: string
          created_at: string | null
          description: string
          estimated_effort_hours: number | null
          id: string
          priority: string | null
          project_id: string
          rejection_reason: string | null
          requested_by: string
          spec_id: string | null
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          actual_effort_hours?: number | null
          approved_at?: string | null
          approved_by?: string | null
          assigned_to?: string | null
          change_type: string
          created_at?: string | null
          description: string
          estimated_effort_hours?: number | null
          id?: string
          priority?: string | null
          project_id: string
          rejection_reason?: string | null
          requested_by: string
          spec_id?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          actual_effort_hours?: number | null
          approved_at?: string | null
          approved_by?: string | null
          assigned_to?: string | null
          change_type?: string
          created_at?: string | null
          description?: string
          estimated_effort_hours?: number | null
          id?: string
          priority?: string | null
          project_id?: string
          rejection_reason?: string | null
          requested_by?: string
          spec_id?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_spec_change_requests_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_spec_change_requests_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_spec_change_requests_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_spec_change_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_spec_change_requests_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "project_specs"
            referencedColumns: ["id"]
          },
        ]
      }
      project_spec_reviews: {
        Row: {
          created_at: string | null
          feedback: string | null
          id: string
          rating: number | null
          review_notes: string | null
          review_type: string
          reviewed_at: string | null
          reviewer_id: string
          spec_id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          feedback?: string | null
          id?: string
          rating?: number | null
          review_notes?: string | null
          review_type?: string
          reviewed_at?: string | null
          reviewer_id: string
          spec_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          feedback?: string | null
          id?: string
          rating?: number | null
          review_notes?: string | null
          review_type?: string
          reviewed_at?: string | null
          reviewer_id?: string
          spec_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_spec_reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_spec_reviews_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "project_specs"
            referencedColumns: ["id"]
          },
        ]
      }
      project_specs: {
        Row: {
          content: Json | null
          created_at: string | null
          created_by: string
          id: string
          is_current: boolean | null
          metadata: Json | null
          project_id: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          spec_type: string
          status: string | null
          title: string
          updated_at: string | null
          version: string | null
        }
        Insert: {
          content?: Json | null
          created_at?: string | null
          created_by: string
          id?: string
          is_current?: boolean | null
          metadata?: Json | null
          project_id: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          spec_type: string
          status?: string | null
          title: string
          updated_at?: string | null
          version?: string | null
        }
        Update: {
          content?: Json | null
          created_at?: string | null
          created_by?: string
          id?: string
          is_current?: boolean | null
          metadata?: Json | null
          project_id?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          spec_type?: string
          status?: string | null
          title?: string
          updated_at?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_specs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_specs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_specs_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      project_subscriptions: {
        Row: {
          auto_renew: boolean | null
          created_at: string | null
          expires_at: string | null
          id: string
          is_paid: boolean | null
          metadata: Json | null
          plan_key: string | null
          project_id: string | null
          started_at: string | null
          status: string | null
          stripe_subscription_id: string | null
          updated_at: string | null
        }
        Insert: {
          auto_renew?: boolean | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          is_paid?: boolean | null
          metadata?: Json | null
          plan_key?: string | null
          project_id?: string | null
          started_at?: string | null
          status?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
        }
        Update: {
          auto_renew?: boolean | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          is_paid?: boolean | null
          metadata?: Json | null
          plan_key?: string | null
          project_id?: string | null
          started_at?: string | null
          status?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_subscriptions_plan_key_fkey"
            columns: ["plan_key"]
            isOneToOne: false
            referencedRelation: "m_plans"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "project_subscriptions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_task_spec_links: {
        Row: {
          created_at: string | null
          id: string
          link_type: string
          notes: string | null
          spec_id: string
          task_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          link_type?: string
          notes?: string | null
          spec_id: string
          task_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          link_type?: string
          notes?: string | null
          spec_id?: string
          task_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_task_spec_links_spec_id_fkey"
            columns: ["spec_id"]
            isOneToOne: false
            referencedRelation: "project_specs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_task_spec_links_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "project_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      project_tasks: {
        Row: {
          assignee_id: string | null
          created_at: string | null
          deadline_date: string | null
          description: string | null
          id: string
          is_completed: boolean | null
          is_urgent: boolean
          order_index: number | null
          parent_task_id: string | null
          project_id: string
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          assignee_id?: string | null
          created_at?: string | null
          deadline_date?: string | null
          description?: string | null
          id?: string
          is_completed?: boolean | null
          is_urgent?: boolean
          order_index?: number | null
          parent_task_id?: string | null
          project_id: string
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          assignee_id?: string | null
          created_at?: string | null
          deadline_date?: string | null
          description?: string | null
          id?: string
          is_completed?: boolean | null
          is_urgent?: boolean
          order_index?: number | null
          parent_task_id?: string | null
          project_id?: string
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_project_tasks_parent_task_id"
            columns: ["parent_task_id"]
            isOneToOne: false
            referencedRelation: "project_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_updates: {
        Row: {
          content: string | null
          created_at: string | null
          id: string
          project_id: string | null
          reported_by: string | null
          status_change: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          content?: string | null
          created_at?: string | null
          id?: string
          project_id?: string | null
          reported_by?: string | null
          status_change?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          id?: string
          project_id?: string | null
          reported_by?: string | null
          status_change?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_updates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_updates_reported_by_fkey"
            columns: ["reported_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          actual_end_date: string | null
          ai_generated_proposal: string | null
          allocated_credits: number | null
          analysis_data: Json | null
          analysis_extended_at: string | null
          analysis_extended_data: Json | null
          analyzed_at: string | null
          app_id: string | null
          benefit: string | null
          budget: number | null
          created_at: string | null
          creator_id: string
          currency: string | null
          end_date: string | null
          id: string
          is_app_project: boolean | null
          is_official: boolean
          is_public: boolean
          language_code: string | null
          mission: string | null
          original_idea: string | null
          original_idea_id: string | null
          payment_type: string | null
          post_permission_level: string
          project_description: string | null
          project_name: string
          project_stage: number | null
          slug: string | null
          start_date: string | null
          status: string
          summary: string | null
          target_audience: string | null
          target_date: string | null
          updated_at: string | null
        }
        Insert: {
          actual_end_date?: string | null
          ai_generated_proposal?: string | null
          allocated_credits?: number | null
          analysis_data?: Json | null
          analysis_extended_at?: string | null
          analysis_extended_data?: Json | null
          analyzed_at?: string | null
          app_id?: string | null
          benefit?: string | null
          budget?: number | null
          created_at?: string | null
          creator_id?: string
          currency?: string | null
          end_date?: string | null
          id?: string
          is_app_project?: boolean | null
          is_official?: boolean
          is_public?: boolean
          language_code?: string | null
          mission?: string | null
          original_idea?: string | null
          original_idea_id?: string | null
          payment_type?: string | null
          post_permission_level?: string
          project_description?: string | null
          project_name: string
          project_stage?: number | null
          slug?: string | null
          start_date?: string | null
          status?: string
          summary?: string | null
          target_audience?: string | null
          target_date?: string | null
          updated_at?: string | null
        }
        Update: {
          actual_end_date?: string | null
          ai_generated_proposal?: string | null
          allocated_credits?: number | null
          analysis_data?: Json | null
          analysis_extended_at?: string | null
          analysis_extended_data?: Json | null
          analyzed_at?: string | null
          app_id?: string | null
          benefit?: string | null
          budget?: number | null
          created_at?: string | null
          creator_id?: string
          currency?: string | null
          end_date?: string | null
          id?: string
          is_app_project?: boolean | null
          is_official?: boolean
          is_public?: boolean
          language_code?: string | null
          mission?: string | null
          original_idea?: string | null
          original_idea_id?: string | null
          payment_type?: string | null
          post_permission_level?: string
          project_description?: string | null
          project_name?: string
          project_stage?: number | null
          slug?: string | null
          start_date?: string | null
          status?: string
          summary?: string | null
          target_audience?: string | null
          target_date?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_original_idea_id_fkey"
            columns: ["original_idea_id"]
            isOneToOne: false
            referencedRelation: "ideas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_project_stage_fkey"
            columns: ["project_stage"]
            isOneToOne: false
            referencedRelation: "m_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      resources: {
        Row: {
          content: string | null
          content_type: string
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          resource_type: string
          tags: string[] | null
          title: string
          updated_at: string | null
          url: string | null
        }
        Insert: {
          content?: string | null
          content_type?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          resource_type: string
          tags?: string[] | null
          title: string
          updated_at?: string | null
          url?: string | null
        }
        Update: {
          content?: string | null
          content_type?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          resource_type?: string
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resources_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_categories: {
        Row: {
          category_key: string
          skill_key: string
        }
        Insert: {
          category_key: string
          skill_key: string
        }
        Update: {
          category_key?: string
          skill_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_categories_category_key_fkey"
            columns: ["category_key"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "skill_categories_skill_key_fkey"
            columns: ["skill_key"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["key"]
          },
        ]
      }
      skill_checks: {
        Row: {
          check_item: string
          created_at: string | null
          description: string | null
          id: string
          is_required: boolean | null
          skill_tool_id: string | null
          sort_no: number | null
          updated_at: string | null
        }
        Insert: {
          check_item: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_required?: boolean | null
          skill_tool_id?: string | null
          sort_no?: number | null
          updated_at?: string | null
        }
        Update: {
          check_item?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_required?: boolean | null
          skill_tool_id?: string | null
          sort_no?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skill_checks_skill_tool_id_fkey"
            columns: ["skill_tool_id"]
            isOneToOne: false
            referencedRelation: "skill_tools"
            referencedColumns: ["id"]
          },
        ]
      }
      skill_tools: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          skill_key: string
          sort_no: number | null
          tool_key: string
          tool_name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          skill_key: string
          sort_no?: number | null
          tool_key: string
          tool_name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          skill_key?: string
          sort_no?: number | null
          tool_key?: string
          tool_name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "skill_tools_skill_key_fkey"
            columns: ["skill_key"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["key"]
          },
        ]
      }
      skills: {
        Row: {
          created_at: string | null
          description: string | null
          is_main: boolean
          key: string
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          is_main?: boolean
          key: string
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          is_main?: boolean
          key?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      stripe_account_logs: {
        Row: {
          created_at: string | null
          id: string
          log_type: string
          message: string | null
          metadata: Json | null
          stripe_account_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          log_type: string
          message?: string | null
          metadata?: Json | null
          stripe_account_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          log_type?: string
          message?: string | null
          metadata?: Json | null
          stripe_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stripe_account_logs_stripe_account_id_fkey"
            columns: ["stripe_account_id"]
            isOneToOne: false
            referencedRelation: "stripe_accounts"
            referencedColumns: ["stripe_account_id"]
          },
        ]
      }
      stripe_accounts: {
        Row: {
          account_type: string
          charges_enabled: boolean | null
          created_at: string | null
          id: string
          payouts_enabled: boolean | null
          status: string | null
          stripe_account_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          account_type: string
          charges_enabled?: boolean | null
          created_at?: string | null
          id?: string
          payouts_enabled?: boolean | null
          status?: string | null
          stripe_account_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          account_type?: string
          charges_enabled?: boolean | null
          created_at?: string | null
          id?: string
          payouts_enabled?: boolean | null
          status?: string | null
          stripe_account_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      stripe_fees: {
        Row: {
          amount: number
          created_at: string | null
          fee_type: string
          id: string
          percentage: number | null
          stripe_payment_intent_id: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          fee_type: string
          id?: string
          percentage?: number | null
          stripe_payment_intent_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          fee_type?: string
          id?: string
          percentage?: number | null
          stripe_payment_intent_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stripe_fees_stripe_payment_intent_id_fkey"
            columns: ["stripe_payment_intent_id"]
            isOneToOne: false
            referencedRelation: "stripe_payments"
            referencedColumns: ["stripe_payment_intent_id"]
          },
        ]
      }
      stripe_payments: {
        Row: {
          amount: number
          created_at: string | null
          currency: string | null
          id: string
          payment_method: string | null
          product_id: string | null
          project_id: string | null
          status: string
          stripe_payment_intent_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          currency?: string | null
          id?: string
          payment_method?: string | null
          product_id?: string | null
          project_id?: string | null
          status: string
          stripe_payment_intent_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          currency?: string | null
          id?: string
          payment_method?: string | null
          product_id?: string | null
          project_id?: string | null
          status?: string
          stripe_payment_intent_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stripe_payments_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stripe_payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_payouts: {
        Row: {
          amount: number
          arrival_date: string | null
          created_at: string | null
          currency: string | null
          id: string
          status: string
          stripe_account_id: string
          stripe_payout_id: string
          updated_at: string | null
        }
        Insert: {
          amount: number
          arrival_date?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          status: string
          stripe_account_id: string
          stripe_payout_id: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          arrival_date?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          status?: string
          stripe_account_id?: string
          stripe_payout_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stripe_payouts_stripe_account_id_fkey"
            columns: ["stripe_account_id"]
            isOneToOne: false
            referencedRelation: "stripe_accounts"
            referencedColumns: ["stripe_account_id"]
          },
        ]
      }
      stripe_refunds: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          reason: string | null
          status: string
          stripe_payment_intent_id: string
          stripe_refund_id: string
          updated_at: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          reason?: string | null
          status: string
          stripe_payment_intent_id: string
          stripe_refund_id: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          reason?: string | null
          status?: string
          stripe_payment_intent_id?: string
          stripe_refund_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stripe_refunds_stripe_payment_intent_id_fkey"
            columns: ["stripe_payment_intent_id"]
            isOneToOne: false
            referencedRelation: "stripe_payments"
            referencedColumns: ["stripe_payment_intent_id"]
          },
        ]
      }
      stripe_transfers: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          status: string
          stripe_destination_account_id: string
          stripe_payment_intent_id: string
          stripe_transfer_id: string
          updated_at: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          status: string
          stripe_destination_account_id: string
          stripe_payment_intent_id: string
          stripe_transfer_id: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          status?: string
          stripe_destination_account_id?: string
          stripe_payment_intent_id?: string
          stripe_transfer_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stripe_transfers_stripe_destination_account_id_fkey"
            columns: ["stripe_destination_account_id"]
            isOneToOne: false
            referencedRelation: "stripe_accounts"
            referencedColumns: ["stripe_account_id"]
          },
          {
            foreignKeyName: "stripe_transfers_stripe_payment_intent_id_fkey"
            columns: ["stripe_payment_intent_id"]
            isOneToOne: false
            referencedRelation: "stripe_payments"
            referencedColumns: ["stripe_payment_intent_id"]
          },
        ]
      }
      stripe_webhook_logs: {
        Row: {
          created_at: string | null
          event_type: string
          id: number
          is_completed: boolean
          session_id: string | null
          stripe_event_id: string
          updated_at: string | null
          user_id: string | null
          workspace_id: string | null
        }
        Insert: {
          created_at?: string | null
          event_type: string
          id?: number
          is_completed?: boolean
          session_id?: string | null
          stripe_event_id: string
          updated_at?: string | null
          user_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_type?: string
          id?: number
          is_completed?: boolean
          session_id?: string | null
          stripe_event_id?: string
          updated_at?: string | null
          user_id?: string | null
          workspace_id?: string | null
        }
        Relationships: []
      }
      translations: {
        Row: {
          created_at: string | null
          creator_id: string | null
          field_name: string
          id: string
          is_auto_translated: boolean
          language_code: string
          record_id: string
          table_name: string
          translated_text: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          creator_id?: string | null
          field_name: string
          id?: string
          is_auto_translated?: boolean
          language_code: string
          record_id: string
          table_name: string
          translated_text: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          creator_id?: string | null
          field_name?: string
          id?: string
          is_auto_translated?: boolean
          language_code?: string
          record_id?: string
          table_name?: string
          translated_text?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "translations_language_code_fkey"
            columns: ["language_code"]
            isOneToOne: false
            referencedRelation: "m_languages"
            referencedColumns: ["code"]
          },
        ]
      }
      user_course_progress: {
        Row: {
          completed_steps: number[] | null
          course_id: string
          created_at: string | null
          current_step: number | null
          id: string
          last_accessed_at: string | null
          started_at: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          completed_steps?: number[] | null
          course_id: string
          created_at?: string | null
          current_step?: number | null
          id?: string
          last_accessed_at?: string | null
          started_at?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_steps?: number[] | null
          course_id?: string
          created_at?: string | null
          current_step?: number | null
          id?: string
          last_accessed_at?: string | null
          started_at?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_course_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_course_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_courses: {
        Row: {
          course_id: string
          id: string
          started_at: string | null
          status: string | null
          user_id: string
        }
        Insert: {
          course_id: string
          id?: string
          started_at?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          course_id?: string
          id?: string
          started_at?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_courses_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_courses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_credits: {
        Row: {
          created_at: string | null
          current_credits: number | null
          daily_reset_date: string | null
          id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          current_credits?: number | null
          daily_reset_date?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_credits?: number | null
          daily_reset_date?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_credits_balance_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_credits_history: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          reason: string | null
          related_payment_id: string | null
          type: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          reason?: string | null
          related_payment_id?: string | null
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          reason?: string | null
          related_payment_id?: string | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_credits_history_related_payment_id_fkey"
            columns: ["related_payment_id"]
            isOneToOne: false
            referencedRelation: "user_payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_credits_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_github_accounts: {
        Row: {
          access_token: string
          created_at: string | null
          github_user_id: number
          github_username: string
          id: string
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          access_token: string
          created_at?: string | null
          github_user_id: number
          github_username: string
          id?: string
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string | null
          github_user_id?: number
          github_username?: string
          id?: string
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_payments: {
        Row: {
          amount: number
          created_at: string | null
          currency: string | null
          development_project_id: string | null
          id: string
          paid_at: string | null
          payee_id: string | null
          payer_id: string | null
          payment_method: string | null
          payment_type: string
          plan_type: string | null
          project_id: string | null
          stage_id: number | null
          status: string
          stripe_customer_id: string | null
          stripe_invoice_id: string | null
          stripe_payment_intent_id: string | null
          stripe_subscription_id: string | null
          target_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          currency?: string | null
          development_project_id?: string | null
          id?: string
          paid_at?: string | null
          payee_id?: string | null
          payer_id?: string | null
          payment_method?: string | null
          payment_type: string
          plan_type?: string | null
          project_id?: string | null
          stage_id?: number | null
          status?: string
          stripe_customer_id?: string | null
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_subscription_id?: string | null
          target_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          currency?: string | null
          development_project_id?: string | null
          id?: string
          paid_at?: string | null
          payee_id?: string | null
          payer_id?: string | null
          payment_method?: string | null
          payment_type?: string
          plan_type?: string | null
          project_id?: string | null
          stage_id?: number | null
          status?: string
          stripe_customer_id?: string | null
          stripe_invoice_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_subscription_id?: string | null
          target_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_payments_development_project_id_fkey"
            columns: ["development_project_id"]
            isOneToOne: false
            referencedRelation: "development_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_payments_payee_id_fkey"
            columns: ["payee_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_payments_payer_id_fkey"
            columns: ["payer_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_payments_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "m_development_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profile_attribute_values: {
        Row: {
          created_at: string | null
          id: string
          profile_attribute_key: string
          updated_at: string | null
          user_id: string
          value: number | null
          value_boolean: boolean | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          profile_attribute_key: string
          updated_at?: string | null
          user_id: string
          value?: number | null
          value_boolean?: boolean | null
        }
        Update: {
          created_at?: string | null
          id?: string
          profile_attribute_key?: string
          updated_at?: string | null
          user_id?: string
          value?: number | null
          value_boolean?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "user_profile_attribute_values_profile_attribute_key_fkey"
            columns: ["profile_attribute_key"]
            isOneToOne: false
            referencedRelation: "profile_attributes"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "user_profile_attribute_values_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_profiles: {
        Row: {
          ai_profile_generated_at: string | null
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          display_name: string | null
          engineer_profile_completed: boolean | null
          id: string
          is_engineer: boolean
          sns_links: Json | null
          total_developer_points: number | null
          updated_at: string | null
          username: string | null
        }
        Insert: {
          ai_profile_generated_at?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          engineer_profile_completed?: boolean | null
          id: string
          is_engineer?: boolean
          sns_links?: Json | null
          total_developer_points?: number | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          ai_profile_generated_at?: string | null
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          engineer_profile_completed?: boolean | null
          id?: string
          is_engineer?: boolean
          sns_links?: Json | null
          total_developer_points?: number | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      user_settings: {
        Row: {
          created_at: string | null
          display_currency: string | null
          email: string | null
          email_notification: string | null
          id: string
          is_app_admin: boolean | null
          language_preference: string | null
          marketing_emails: boolean | null
          onboarding_completed: boolean
          theme_preference: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          display_currency?: string | null
          email?: string | null
          email_notification?: string | null
          id: string
          is_app_admin?: boolean | null
          language_preference?: string | null
          marketing_emails?: boolean | null
          onboarding_completed?: boolean
          theme_preference?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          display_currency?: string | null
          email?: string | null
          email_notification?: string | null
          id?: string
          is_app_admin?: boolean | null
          language_preference?: string | null
          marketing_emails?: boolean | null
          onboarding_completed?: boolean
          theme_preference?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      user_skills: {
        Row: {
          created_at: string | null
          id: string
          skill_key: string
          skill_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          skill_key: string
          skill_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          skill_key?: string
          skill_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_skills_skill_key_fkey"
            columns: ["skill_key"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "user_skills_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_subscription_history: {
        Row: {
          action: string
          actual_payment_amount: number | null
          created_at: string | null
          id: string
          invoice_id: string | null
          metadata: Json | null
          new_plan_key: string
          new_status: string
          new_stripe_subscription_id: string | null
          old_plan_key: string | null
          old_status: string | null
          old_stripe_subscription_id: string | null
          payment_date: string | null
          payment_reason: string | null
          previous_plan_key: string | null
          reason: string | null
          subscription_id: string
          user_id: string
        }
        Insert: {
          action: string
          actual_payment_amount?: number | null
          created_at?: string | null
          id?: string
          invoice_id?: string | null
          metadata?: Json | null
          new_plan_key: string
          new_status: string
          new_stripe_subscription_id?: string | null
          old_plan_key?: string | null
          old_status?: string | null
          old_stripe_subscription_id?: string | null
          payment_date?: string | null
          payment_reason?: string | null
          previous_plan_key?: string | null
          reason?: string | null
          subscription_id: string
          user_id: string
        }
        Update: {
          action?: string
          actual_payment_amount?: number | null
          created_at?: string | null
          id?: string
          invoice_id?: string | null
          metadata?: Json | null
          new_plan_key?: string
          new_status?: string
          new_stripe_subscription_id?: string | null
          old_plan_key?: string | null
          old_status?: string | null
          old_stripe_subscription_id?: string | null
          payment_date?: string | null
          payment_reason?: string | null
          previous_plan_key?: string | null
          reason?: string | null
          subscription_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_subscription_history_new_plan_key_fkey"
            columns: ["new_plan_key"]
            isOneToOne: false
            referencedRelation: "m_plans"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "user_subscription_history_old_plan_key_fkey"
            columns: ["old_plan_key"]
            isOneToOne: false
            referencedRelation: "m_plans"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "user_subscription_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_subscriptions: {
        Row: {
          actual_payment_amount: number | null
          billing_cycle: string | null
          contributor_id: string | null
          coupon_applied_at: string | null
          coupon_code: string | null
          coupon_discount_amount: number | null
          coupon_discount_percent: number | null
          created_at: string | null
          discount_amount: number | null
          discount_percent: number | null
          ended_at: string | null
          environment: string
          id: string
          invoice_id: string | null
          payment_date: string | null
          payment_reason: string | null
          plan_key: string
          previous_plan_key: string | null
          project_contributor_id: string | null
          project_contributor_plan_id: string | null
          project_id: string | null
          project_plan_id: string | null
          project_plans_id: string | null
          started_at: string | null
          status: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          actual_payment_amount?: number | null
          billing_cycle?: string | null
          contributor_id?: string | null
          coupon_applied_at?: string | null
          coupon_code?: string | null
          coupon_discount_amount?: number | null
          coupon_discount_percent?: number | null
          created_at?: string | null
          discount_amount?: number | null
          discount_percent?: number | null
          ended_at?: string | null
          environment?: string
          id?: string
          invoice_id?: string | null
          payment_date?: string | null
          payment_reason?: string | null
          plan_key: string
          previous_plan_key?: string | null
          project_contributor_id?: string | null
          project_contributor_plan_id?: string | null
          project_id?: string | null
          project_plan_id?: string | null
          project_plans_id?: string | null
          started_at?: string | null
          status?: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          actual_payment_amount?: number | null
          billing_cycle?: string | null
          contributor_id?: string | null
          coupon_applied_at?: string | null
          coupon_code?: string | null
          coupon_discount_amount?: number | null
          coupon_discount_percent?: number | null
          created_at?: string | null
          discount_amount?: number | null
          discount_percent?: number | null
          ended_at?: string | null
          environment?: string
          id?: string
          invoice_id?: string | null
          payment_date?: string | null
          payment_reason?: string | null
          plan_key?: string
          previous_plan_key?: string | null
          project_contributor_id?: string | null
          project_contributor_plan_id?: string | null
          project_id?: string | null
          project_plan_id?: string | null
          project_plans_id?: string | null
          started_at?: string | null
          status?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_subscriptions_plan_key_fkey"
            columns: ["plan_key"]
            isOneToOne: false
            referencedRelation: "m_plans"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "user_subscriptions_project_contributor_id_fkey"
            columns: ["project_contributor_id"]
            isOneToOne: false
            referencedRelation: "project_contributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_subscriptions_project_contributor_plan_id_fkey"
            columns: ["project_contributor_plan_id"]
            isOneToOne: false
            referencedRelation: "project_contributor_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_subscriptions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_subscriptions_project_plan_id_fkey"
            columns: ["project_plan_id"]
            isOneToOne: false
            referencedRelation: "project_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_visits: {
        Row: {
          created_at: string | null
          id: string
          ip_address: unknown | null
          referrer: string | null
          session_id: string | null
          target_id: string
          target_type: string
          updated_at: string | null
          user_agent: string | null
          user_id: string | null
          visited_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          ip_address?: unknown | null
          referrer?: string | null
          session_id?: string | null
          target_id: string
          target_type: string
          updated_at?: string | null
          user_agent?: string | null
          user_id?: string | null
          visited_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          ip_address?: unknown | null
          referrer?: string | null
          session_id?: string | null
          target_id?: string
          target_type?: string
          updated_at?: string | null
          user_agent?: string | null
          user_id?: string | null
          visited_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_visits_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      vectors: {
        Row: {
          created_at: string | null
          embedding: string | null
          id: string
          section_text: string | null
          section_title: string | null
          source_id: string
          source_table: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          embedding?: string | null
          id?: string
          section_text?: string | null
          section_title?: string | null
          source_id: string
          source_table: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          embedding?: string | null
          id?: string
          section_text?: string | null
          section_title?: string | null
          source_id?: string
          source_table?: string
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_discount: {
        Args: {
          p_payment_intent_id?: string
          p_product_id: string
          p_user_id: string
        }
        Returns: {
          discount_amount: number
          final_price: number
          message: string
          success: boolean
        }[]
      }
      apply_product_discount: {
        Args: {
          p_payment_intent_id?: string
          p_product_id: string
          p_user_id: string
        }
        Returns: {
          discount_amount: number
          final_price: number
          message: string
          pattern_name: string
          stage_name: string
          success: boolean
        }[]
      }
      apply_staged_discount: {
        Args: {
          p_payment_intent_id?: string
          p_product_id: string
          p_user_id: string
        }
        Returns: {
          discount_amount: number
          final_price: number
          message: string
          pattern_name: string
          stage_name: string
          success: boolean
        }[]
      }
      calculate_product_discount_price: {
        Args: { p_product_id: string }
        Returns: {
          discount_amount: number
          final_price: number
          original_price: number
          pattern_name: string
          remaining_count: number
          stage_name: string
        }[]
      }
      calculate_product_price: {
        Args: { p_product_id: string; p_user_id?: string }
        Returns: {
          discount_amount: number
          discount_name: string
          final_price: number
          original_price: number
          remaining_count: number
        }[]
      }
      calculate_staged_discount_price: {
        Args: { p_product_id: string; p_user_id?: string }
        Returns: {
          discount_amount: number
          final_price: number
          original_price: number
          pattern_name: string
          remaining_count: number
          stage_name: string
        }[]
      }
      can_post_to_project: {
        Args: { project_id: string; user_id: string }
        Returns: boolean
      }
      cleanup_old_secret_files: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      copy_discount_pattern_to_product: {
        Args: { p_pattern_id: string; p_product_id: string }
        Returns: boolean
      }
      format_file_size: {
        Args: { bytes: number }
        Returns: string
      }
      get_completed_steps_count: {
        Args: { p_course_id: string; p_user_id: string }
        Returns: number
      }
      get_daily_credits_status: {
        Args: { p_date?: string }
        Returns: Json
      }
      get_product_discount_usage: {
        Args: { p_product_id: string }
        Returns: {
          remaining_count: number
          stage_id: string
          stage_name: string
          threshold_count: number
          used_count: number
        }[]
      }
      is_app_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_project_member: {
        Args: { project_id: string } | { project_id: string; user_id: string }
        Returns: boolean
      }
      is_step_completed: {
        Args: { p_course_id: string; p_step_number: number; p_user_id: string }
        Returns: boolean
      }
      join_official_project: {
        Args: { user_id: string }
        Returns: undefined
      }
      process_notifications: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      project_role_checker: {
        Args: { project_id: string; required_role: string; user_id: string }
        Returns: boolean
      }
      record_page_visit: {
        Args: {
          p_access_link_code?: string
          p_ip_address?: unknown
          p_page_path: string
          p_page_title?: string
          p_referrer?: string
          p_session_id?: string
          p_user_agent?: string
        }
        Returns: string
      }
      refill_daily_credits: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      search_vectors: {
        Args: {
          in_source_table?: string
          query_embedding: string
          top_k?: number
        }
        Returns: {
          distance: number
          id: string
          section_text: string
          section_title: string
          source_id: string
          source_table: string
        }[]
      }
      update_app_zip_info: {
        Args: { app_id: string; file_path: string; file_size: number }
        Returns: undefined
      }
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
  public: {
    Enums: {},
  },
} as const
