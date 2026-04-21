export type Plan = "free" | "pro" | "premium";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  plan: Plan;
  plan_expires_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface TokenUsage {
  id: number;
  user_id: string;
  feature: string;
  tokens_used: number;
  cost_usd: number | null;
  created_at: string;
}

export interface WatchlistItem {
  id: number;
  user_id: string;
  symbol: string;
  added_at: string;
}

export interface QuotaStatus {
  used: number;
  limit: number;
  remaining: number;
  resetAt: string;
  plan: Plan;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id" | "created_at">>;
        Relationships: [];
      };
      token_usage: {
        Row: TokenUsage;
        Insert: Omit<TokenUsage, "id" | "created_at">;
        Update: never;
        Relationships: [];
      };
      watchlist: {
        Row: WatchlistItem;
        Insert: Omit<WatchlistItem, "id" | "added_at">;
        Update: Partial<Omit<WatchlistItem, "id" | "user_id">>;
        Relationships: [];
      };
    };
    Views: {
      v_token_usage_today: {
        Row: { user_id: string; tokens_used_today: number };
        Relationships: [];
      };
    };
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
