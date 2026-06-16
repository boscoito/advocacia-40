"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";

export default function TriagemPage() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [cidade, setCidade] = useState("");
  const [areaJuridica, setAreaJuridica] = useState("");
  const [descricaoCaso, setDescricaoCaso] = useState("");
  const [consentimento, setConsentimento] = useState(false);
  const [loading, setLoading] = useState(false);

  const inputClass =
    "w-full border border-gray-300 rounded-lg p-3 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500";

  async function enviar() {
    if (!nome || !telefone || !cidade || !areaJuridica) {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    if (!consentimento) {
      alert(
        "É necessário autorizar o tratamento dos dados."
      );
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("leads")
      .insert([
        {
          nome,
          telefone,
          email,
          cidade,
          area_juridica: areaJuridica,
          descricao_caso: descricaoCaso,
        },
      ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Solicitação enviada com sucesso.");

    window.open(
      "https://wa.me/5591985105020?text=Olá,%20acabei%20de%20enviar%20uma%20solicitação%20pelo%20site.",
      "_blank"
    );

    setNome("");
    setTelefone("");
    setEmail("");
    setCidade("");
    setAreaJuridica("");
    setDescricaoCaso("");
    setConsentimento(false);
  }

  return (
    <main className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Cabeçalho */}
        <div className="text-center mb-10">

          <Image
            src="/logo.png"
            alt="PB Consultoria Jurídica"
            width={120}
            height={120}
            className="mx-auto mb-4"
          />

          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Solicite uma Análise Inicial
          </h1>

          <p className="text-lg text-gray-600 mb-6">
            Preencha as informações abaixo.
            Nossa equipe analisará sua demanda
            e retornará o contato.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm">
              Atendimento Personalizado
            </span>

            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm">
              Sigilo Profissional
            </span>

            <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm">
              Análise Inicial Gratuita
            </span>
          </div>

        </div>

        {/* Formulário */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Nome Completo *"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className={inputClass}
            />

            <input
              type="text"
              placeholder="Telefone *"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className={inputClass}
            />

            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />

            <input
              type="text"
              placeholder="Cidade *"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              className={inputClass}
            />

          </div>

          <div className="mt-4">
            <select
              value={areaJuridica}
              onChange={(e) => setAreaJuridica(e.target.value)}
              className={inputClass}
            >
              <option value="">
                Selecione a área jurídica
              </option>

              <option value="Direito Eleitoral">
                Direito Eleitoral
              </option>

              <option value="Direito Administrativo">
                Direito Administrativo
              </option>

              <option value="Direito Empresarial">
                Direito Empresarial
              </option>

              <option value="Direito Trabalhista">
                Direito Trabalhista
              </option>
            </select>
          </div>

          <div className="mt-4">
            <textarea
              rows={6}
              placeholder="Descreva resumidamente sua situação..."
              value={descricaoCaso}
              onChange={(e) =>
                setDescricaoCaso(e.target.value)
              }
              className={inputClass}
            />
          </div>

          <div className="mt-6">
            <label className="flex gap-3 items-start text-gray-700">
              <input
                type="checkbox"
                checked={consentimento}
                onChange={(e) =>
                  setConsentimento(e.target.checked)
                }
                className="mt-1"
              />

              <span className="text-sm">
                Autorizo o tratamento dos dados
                fornecidos para fins de análise
                jurídica e contato, conforme a LGPD.
              </span>
            </label>
          </div>

          <button
            onClick={enviar}
            disabled={loading}
            className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition duration-300"
          >
            {loading
              ? "Enviando..."
              : "Enviar Solicitação"}
          </button>

        </div>

        {/* Informações */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">

          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold text-gray-900 mb-2">
              Atendimento
            </h3>

            <p className="text-gray-600 text-sm">
              Retorno rápido após análise inicial.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold text-gray-900 mb-2">
              Sigilo
            </h3>

            <p className="text-gray-600 text-sm">
              Informações protegidas e tratadas
              com confidencialidade.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold text-gray-900 mb-2">
              LGPD
            </h3>

            <p className="text-gray-600 text-sm">
              Tratamento de dados conforme a
              legislação vigente.
            </p>
          </div>

        </div>

        {/* Contato */}
        <div className="bg-white rounded-xl shadow p-6 mt-6">
          <h3 className="font-bold text-xl text-gray-900 mb-4">
            Contato Direto
          </h3>

          <p className="text-gray-700">
            WhatsApp: (91) 98510-5020
          </p>

          <p className="text-gray-700">
            Belém - Pará
          </p>
        </div>

        {/* Rodapé */}
        <footer className="mt-12 text-center text-sm text-gray-500 border-t pt-6">
          <p>© 2025 PB Consultoria Jurídica</p>

          <p>Todos os direitos reservados.</p>

          <p>
            Atendimento em Direito Eleitoral,
            Administrativo, Empresarial e Trabalhista.
          </p>
        </footer>

      </div>
    </main>
  );
}