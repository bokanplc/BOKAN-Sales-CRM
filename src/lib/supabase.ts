import { createClient } from "@supabase/supabase-js";

// This is the public publishable key. It is designed for browser use.
// Authorization is enforced by Supabase Auth and row-level security policies.
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || "https://vxxkpllqqxnqrtxkjjbh.supabase.co";
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || "sb_publishable_7qr8_Wwtpj_XG3v-Othdbw_HOl1Zquh";

export const isSupabaseConfigured = Boolean(url && key);
export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export type Role = "owner" | "sales_manager" | "supervisor" | "junior_sales" | "senior_sales";
export type Membership = {
  id: string;
  organization_id: string;
  user_id: string;
  full_name: string;
  role: Role;
  team_name: string | null;
  active: boolean;
};