"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import LeadTable from "./LeadTable";

type Lead = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  area_juridica: string;
  status: string;
  fase: string;
  data_retorno: string | null;
  created_at: string;
};

export default function AdminPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterArea, setFilterArea] = useState("todas");
  const [filterStatus, setFilterStatus] = useState("todos");

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setLeads(data || []);
    }

    setLoading(false);
  }

  async function updateLead(
    id: string,
    field: string,
    value: string | null
  ) {
    const { error } = await supabase
      .from("leads")
      .update({
        [field]: value,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      return;
    }

    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id
          ? { ...lead, [field]: value }
          : lead
      )
    );
  }

  const filteredLeads = leads.filter((lead) => {
    const matchSearch =
      lead.nome
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      lead.telefone?.includes(searchTerm);

    const matchArea =
      filterArea === "todas" ||
      lead.area_juridica === filterArea;

    const matchStatus =
      filterStatus === "todos" ||
      lead.status === filterStatus;

    return (
      matchSearch &&
      matchArea &&
      matchStatus
    );
  });

  if (loading) {
    return (
      <div className="p-6">
        Carregando leads...
      </div>
    );
  }

  const totalLeads = leads.length;

  const novos = leads.filter(
    (lead) => lead.status === "novo"
  ).length;

  const clientes = leads.filter(
    (lead) => lead.status === "cliente"
  ).length;

  const retornosVencidos = leads.filter(
    (lead) => {
      if (!lead.data_retorno) return false;

      return (
        new Date(lead.data_retorno) <
        new Date()
      );
    }
  ).length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Painel Administrativo - CRM Jurídico
      </h1>

      <Dashboard
        totalLeads={totalLeads}
        novos={novos}
        clientes={clientes}
        retornosVencidos={retornosVencidos}
      />

      <div className="flex gap-3 mb-6 flex-wrap">
        <input
          type="text"
          placeholder="Pesquisar nome ou telefone"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="border rounded px-3 py-2 text-black"
        />

        <select
          value={filterArea}
          onChange={(e) =>
            setFilterArea(e.target.value)
          }
          className="border rounded px-3 py-2 text-black"
        >
          <option value="todas">
            Todas as áreas
          </option>
          <option value="Direito Eleitoral">
            Eleitoral
          </option>
          <option value="Direito Administrativo">
            Administrativo
          </option>
          <option value="Direito Empresarial">
            Empresarial
          </option>
          <option value="Direito Trabalhista">
            Trabalhista
          </option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) =>
            setFilterStatus(e.target.value)
          }
          className="border rounded px-3 py-2 text-black"
        >
          <option value="todos">
            Todos os status
          </option>
          <option value="novo">Novo</option>
          <option value="contato">
            Contato
          </option>
          <option value="qualificado">
            Qualificado
          </option>
          <option value="proposta">
            Proposta
          </option>
          <option value="cliente">
            Cliente
          </option>
          <option value="perdido">
            Perdido
          </option>
        </select>
      </div>

      <LeadTable
        leads={filteredLeads}
        updateLead={updateLead}
      />
    </div>
  );
}