import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && key && !key.includes("your_supabase"));
export const supabase = createClient(
  url || "https://vxxkpllqqxnqrtxkjjbh.supabase.co",
  key || "missing-publishable-key",
  { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
);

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