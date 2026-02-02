// Supabase configuration - uses env vars with fallbacks for backward compatibility
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const projectId =
  supabaseUrl?.split("//")[1]?.split(".")[0] || "wezcqjrjmzjggnswdngd";

export const publicAnonKey =
  supabaseAnonKey ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndlemNxanJqbXpqZ2duc3dkbmdkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk3NTA1OTYsImV4cCI6MjA4NTMyNjU5Nn0.7_0mXXG3365kM2WsFkkaFRjvdtZc_7GyFSNQeMgw8RM";

export const supabaseConfig = {
  url: supabaseUrl || `https://${projectId}.supabase.co`,
  anonKey: publicAnonKey,
};