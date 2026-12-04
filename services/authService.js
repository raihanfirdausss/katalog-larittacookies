import { supabase } from "../lib/supabaseClient";

export async function loginAdmin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data.session;
}

export async function logoutAdmin() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function ambilSesiSaatIni() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

// Memantau perubahan status login (login/logout) secara real-time.
export function pantauSesi(callback) {
  const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
  return () => listener.subscription.unsubscribe();
}