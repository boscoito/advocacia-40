
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold mb-6">
          Pedro Braga
        </h1>

        <h2 className="text-2xl text-gray-600 mb-8">
          Direito Eleitoral, Administrativo,
          Empresarial e Trabalhista
        </h2>

        <p className="text-lg mb-10 max-w-3xl">
          Assessoria jurídica estratégica para
          candidatos, partidos políticos,
          agentes públicos, empresas e cidadãos.
        </p>

        <div className="flex gap-4 flex-wrap">
          <Link
            href="/triagem"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Solicitar Atendimento
          </Link>

          <a
            href="https://wa.me/5591999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            WhatsApp
          </a>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-semibold mb-8">
          Áreas de Atuação
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border p-6 rounded-lg">
            <h4 className="font-bold text-xl mb-2">
              Direito Eleitoral
            </h4>

            <p>
              Registro de candidatura,
              prestação de contas,
              propaganda eleitoral,
              consultoria para campanhas
              e partidos políticos.
            </p>
          </div>

          <div className="border p-6 rounded-lg">
            <h4 className="font-bold text-xl mb-2">
              Direito Administrativo
            </h4>

            <p>
              Servidores públicos,
              processos administrativos,
              licitações e contratos públicos.
            </p>
          </div>

          <div className="border p-6 rounded-lg">
            <h4 className="font-bold text-xl mb-2">
              Direito Empresarial
            </h4>

            <p>
              Consultoria empresarial,
              contratos e gestão de riscos.
            </p>
          </div>

          <div className="border p-6 rounded-lg">
            <h4 className="font-bold text-xl mb-2">
              Direito do Trabalho
            </h4>

            <p>
              Orientação preventiva,
              defesa trabalhista e consultoria.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-semibold mb-6">
            Atendimento Inicial
          </h3>

          <p className="mb-6">
            Preencha nossa triagem jurídica
            para que possamos analisar seu caso
            e entrar em contato.
          </p>

          <Link
            href="/triagem"
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Iniciar Triagem
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-10 mt-10">
        <div className="max-w-5xl mx-auto px-6">
          <h4 className="font-bold text-xl mb-2">
            Pedro Braga
          </h4>

          <p>
            Advocacia Estratégica
          </p>

          <p className="mt-2">
            Belém - Pará
          </p>

          <p>
            contato@seudominio.com.br
          </p>

          <p>
            (91) 99999-9999
          </p>
        </div>
      </footer>
    </main>
  );
}
