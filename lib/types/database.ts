/**
 * Hand-authored to mirror supabase/migrations/*.sql.
 * When a live Supabase project exists, regenerate with:
 *   npx supabase gen types typescript --project-id <id> > lib/types/database.ts
 * Keep this in sync with the migrations until then.
 */

type Timestamp = string;

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          avatar_url: string | null;
          created_at: Timestamp;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          created_at?: Timestamp;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          created_at?: Timestamp;
        };
        Relationships: [];
      };
      events: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          starts_at: Timestamp;
          ends_at: Timestamp | null;
          location: string | null;
          cover_image_url: string | null;
          capacity: number | null;
          created_by: string | null;
          created_at: Timestamp;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          starts_at: Timestamp;
          ends_at?: Timestamp | null;
          location?: string | null;
          cover_image_url?: string | null;
          capacity?: number | null;
          created_by?: string | null;
          created_at?: Timestamp;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string | null;
          starts_at?: Timestamp;
          ends_at?: Timestamp | null;
          location?: string | null;
          cover_image_url?: string | null;
          capacity?: number | null;
          created_by?: string | null;
          created_at?: Timestamp;
        };
        Relationships: [];
      };
      rsvps: {
        Row: {
          id: string;
          event_id: string;
          user_id: string;
          status: "going" | "cancelled";
          created_at: Timestamp;
        };
        Insert: {
          id?: string;
          event_id: string;
          user_id: string;
          status?: "going" | "cancelled";
          created_at?: Timestamp;
        };
        Update: {
          id?: string;
          event_id?: string;
          user_id?: string;
          status?: "going" | "cancelled";
          created_at?: Timestamp;
        };
        Relationships: [];
      };
      polls: {
        Row: {
          id: string;
          question: string;
          status: "open" | "closed";
          closes_at: Timestamp | null;
          created_by: string | null;
          created_at: Timestamp;
        };
        Insert: {
          id?: string;
          question: string;
          status?: "open" | "closed";
          closes_at?: Timestamp | null;
          created_by?: string | null;
          created_at?: Timestamp;
        };
        Update: {
          id?: string;
          question?: string;
          status?: "open" | "closed";
          closes_at?: Timestamp | null;
          created_by?: string | null;
          created_at?: Timestamp;
        };
        Relationships: [];
      };
      poll_options: {
        Row: {
          id: string;
          poll_id: string;
          label: string;
          position: number;
        };
        Insert: {
          id?: string;
          poll_id: string;
          label: string;
          position?: number;
        };
        Update: {
          id?: string;
          poll_id?: string;
          label?: string;
          position?: number;
        };
        Relationships: [];
      };
      poll_votes: {
        Row: {
          id: string;
          poll_id: string;
          option_id: string;
          user_id: string;
          created_at: Timestamp;
        };
        Insert: {
          id?: string;
          poll_id: string;
          option_id: string;
          user_id: string;
          created_at?: Timestamp;
        };
        Update: {
          id?: string;
          poll_id?: string;
          option_id?: string;
          user_id?: string;
          created_at?: Timestamp;
        };
        Relationships: [];
      };
    };
    Views: {
      poll_vote_counts: {
        Row: {
          poll_id: string | null;
          option_id: string | null;
          vote_count: number | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
      toggle_rsvp: {
        Args: { p_event_id: string };
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

// Convenience aliases
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Event = Database["public"]["Tables"]["events"]["Row"];
export type EventInsert = Database["public"]["Tables"]["events"]["Insert"];
export type Rsvp = Database["public"]["Tables"]["rsvps"]["Row"];
export type Poll = Database["public"]["Tables"]["polls"]["Row"];
export type PollOption = Database["public"]["Tables"]["poll_options"]["Row"];
export type PollVote = Database["public"]["Tables"]["poll_votes"]["Row"];
export type PollVoteCount = Database["public"]["Views"]["poll_vote_counts"]["Row"];
