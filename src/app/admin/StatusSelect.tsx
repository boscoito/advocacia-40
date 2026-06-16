"use client";

import { supabase } from "@/lib/supabaseClient";

interface Props {
  leadId: string;
  statusAtual: string;
}

export default function StatusSelect({
  leadId,
  statusAtual,
}: Props) {
  async function alterarStatus(
    novoStatus: string
  ) {
    const { error } = await supabase
      .from("leads")
      .update({
        status: novoStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", leadId);

    if (error) {
      alert("Erro ao atualizar status");
      console.error(error);
    }
  }

  return (
    <select
      defaultValue={statusAtual || "novo"}
      onChange={(e) =>
        alterarStatus(e.target.value)
      }
      style={{
        padding: "6px",
        background: "#111",
        color: "#fff",
        border: "1px solid #444",
        borderRadius: "4px",
      }}
    >
      <option value="novo">Novo</option>
      <option value="contato">Contato</option>
      <option value="qualificado">
        Qualificado
      </option>
      <option value="proposta">
        Proposta
      </option>
      <option value="cliente">Cliente</option>
      <option value="perdido">Perdido</option>
    </select>
  );
}