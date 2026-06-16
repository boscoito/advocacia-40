"use client";

import React, { useState } from "react";
import Interacoes from "./Interacoes";

type Lead = {
  id: string;
  nome: string;
  telefone: string;
  area_juridica: string;
  status: string;
  fase: string;
  data_retorno: string | null;
};

type Props = {
  leads: Lead[];
  updateLead: (
    id: string,
    field: string,
    value: string | null
  ) => Promise<void>;
};

export default function LeadTable({
  leads,
  updateLead,
}: Props) {
  const [leadAberto, setLeadAberto] =
    useState<string | null>(null);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white text-black border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-2 text-left">Nome</th>
            <th className="p-2 text-left">Telefone</th>
            <th className="p-2 text-left">Área</th>
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Fase</th>
            <th className="p-2 text-left">Retorno</th>
            <th className="p-2 text-left">Interações</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <React.Fragment key={lead.id}>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-2">{lead.nome}</td>

                <td className="p-2">
                  {lead.telefone}
                </td>

                <td className="p-2">
                  {lead.area_juridica}
                </td>

                <td className="p-2">
                  <select
                    value={lead.status || "novo"}
                    onChange={(e) =>
                      updateLead(
                        lead.id,
                        "status",
                        e.target.value
                      )
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="novo">Novo</option>
                    <option value="contato">Contato</option>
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
                </td>

                <td className="p-2">
                  <select
                    value={lead.fase || "triagem"}
                    onChange={(e) =>
                      updateLead(
                        lead.id,
                        "fase",
                        e.target.value
                      )
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="triagem">
                      Triagem
                    </option>
                    <option value="analise">
                      Análise
                    </option>
                    <option value="proposta">
                      Proposta
                    </option>
                    <option value="execucao">
                      Execução
                    </option>
                  </select>
                </td>

                <td className="p-2">
                  <input
                    type="date"
                    value={
                      lead.data_retorno
                        ? lead.data_retorno.split("T")[0]
                        : ""
                    }
                    onChange={(e) =>
                      updateLead(
                        lead.id,
                        "data_retorno",
                        e.target.value || null
                      )
                    }
                    className="border rounded px-2 py-1"
                  />
                </td>

                <td className="p-2">
                  <button
                    onClick={() =>
                      setLeadAberto(
                        leadAberto === lead.id
                          ? null
                          : lead.id
                      )
                    }
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    {leadAberto === lead.id
                      ? "Fechar"
                      : "Interações"}
                  </button>
                </td>
              </tr>

              {leadAberto === lead.id && (
                <tr>
                  <td
                    colSpan={7}
                    className="bg-gray-100 p-4"
                  >
                    <Interacoes leadId={lead.id} />
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}