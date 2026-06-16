"use client";

import { useRouter } from "next/navigation";
import { supabase } from '@/lib/supabaseClient'
export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    try {
      await supabase.auth.signOut();

      router.push("/login");

      router.refresh();
    } catch (error) {
      console.error("Erro ao sair:", error);
    }
  }

  return (
    <button
      onClick={handleLogout}
      style={{
        backgroundColor: "#dc2626",
        color: "#fff",
        border: "none",
        padding: "10px 15px",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      Sair
    </button>
  );
}