import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.REACT_APP_SUPABASE_URL ||
  "https://mfbelaqqndkdidflbrvc.supabase.co";

const supabaseAnonKey =
  process.env.REACT_APP_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1mYmVsYXFxbmRrZGlkZmxicnZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzNjAwNzQsImV4cCI6MjA4NjkzNjA3NH0.gPo453HU31QISH-ikbgN4mo_BDZjArdjGmegTWjDPHw";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
