import { Link } from 'react-router-dom';
import { FileText, Download, CheckCircle2, Info } from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Badge, Button } from '../components/ui';
import { CONTACT_INFO } from '../data/siteData';

const GRVPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <Badge variant="yellow" className="mb-6">
                Documento Oficial
              </Badge>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9] mb-8">
                GRV<br />
                <span className="text-yellow-400">Guia Referencial de Valores</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                O GRV estabelece parâmetros para prestação de serviços de Marketing de Experiência, auxiliando agências e clientes na negociação e precificação de projetos.
              </p>
            </div>

            <div className="flex flex-col justify-center">
              <div className="p-8 bg-yellow-400 border-2 border-black">
                <FileText size={48} className="mb-6" />
                <h3 className="text-2xl font-black mb-4">Acesso ao GRV</h3>
                <p className="mb-6">
                  Para ter acesso ao GRV completo, preencha o formulário de registro. O documento será enviado para o e-mail cadastrado.
                </p>
                <p className="text-sm font-bold">
                  Versão atualizada disponível para associados e não-associados.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* What's Inside */}
      <Section background="black" paddingY="lg">
        <Container>
          <h2 className="text-3xl font-black text-white text-center mb-12">
            O que você encontra no <span className="text-yellow-400">GRV</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-white/20 text-white">
              <CheckCircle2 size={32} className="text-yellow-400 mb-4" />
              <h3 className="font-black text-lg mb-2">Tabelas Referenciais</h3>
              <p className="text-sm text-gray-400">
                Valores de referência para diferentes tipos de serviços de Live Marketing.
              </p>
            </div>

            <div className="p-6 border border-white/20 text-white">
              <CheckCircle2 size={32} className="text-yellow-400 mb-4" />
              <h3 className="font-black text-lg mb-2">Modelos de Negociação</h3>
              <p className="text-sm text-gray-400">
                Diferentes modelos de remuneração e contratação aceitos no mercado.
              </p>
            </div>

            <div className="p-6 border border-white/20 text-white">
              <CheckCircle2 size={32} className="text-yellow-400 mb-4" />
              <h3 className="font-black text-lg mb-2">Definições de Escopo</h3>
              <p className="text-sm text-gray-400">
                Clareza sobre o que está incluído em cada tipo de entrega.
              </p>
            </div>

            <div className="p-6 border border-white/20 text-white">
              <CheckCircle2 size={32} className="text-yellow-400 mb-4" />
              <h3 className="font-black text-lg mb-2">Boas Práticas</h3>
              <p className="text-sm text-gray-400">
                Orientações para relações comerciais sustentáveis entre agências e clientes.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Registration Form */}
      <Section background="white" paddingY="lg">
        <Container size="sm">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black tracking-tighter mb-4">
              Solicite o GRV
            </h2>
            <p className="text-gray-600">
              Preencha o formulário abaixo para receber o GRV em seu e-mail.
            </p>
          </div>

          <form className="space-y-6 max-w-xl mx-auto">
            <div>
              <label htmlFor="name" className="block text-sm font-bold uppercase tracking-widest mb-2">
                Nome Completo *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Seu nome"
              />
            </div>

            <div>
              <label htmlFor="position" className="block text-sm font-bold uppercase tracking-widest mb-2">
                Cargo *
              </label>
              <input
                type="text"
                id="position"
                name="position"
                required
                placeholder="Seu cargo"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold uppercase tracking-widest mb-2">
                E-mail Corporativo *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label htmlFor="company" className="block text-sm font-bold uppercase tracking-widest mb-2">
                Empresa *
              </label>
              <input
                type="text"
                id="company"
                name="company"
                required
                placeholder="Nome da empresa"
              />
            </div>

            <div>
              <label htmlFor="cnpj" className="block text-sm font-bold uppercase tracking-widest mb-2">
                CNPJ
              </label>
              <input
                type="text"
                id="cnpj"
                name="cnpj"
                placeholder="00.000.000/0000-00"
              />
            </div>

            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2">
                É associado AMPRO? *
              </label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="member" value="yes" className="w-4 h-4" />
                  <span>Sim</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="member" value="no" className="w-4 h-4" />
                  <span>Não</span>
                </label>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors border-2 border-black"
              >
                Solicitar GRV
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center">
              Ao enviar este formulário, você concorda com nossa política de privacidade e uso de dados.
            </p>
          </form>
        </Container>
      </Section>

      {/* Info Box */}
      <Section background="gray" paddingY="md">
        <Container>
          <div className="flex items-start gap-4 p-6 bg-white border-l-4 border-yellow-400">
            <Info size={24} className="shrink-0 text-yellow-600" />
            <div>
              <h3 className="font-black mb-2">Importante</h3>
              <p className="text-gray-600 text-sm">
                O GRV é um documento referencial e não estabelece preços fixos ou obrigatórios. Os valores devem ser negociados entre as partes considerando as especificidades de cada projeto. Em caso de dúvidas, entre em contato com a AMPRO.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Contact */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="text-center">
            <h2 className="text-2xl font-black tracking-tighter mb-4">
              Dúvidas sobre o GRV?
            </h2>
            <p className="text-gray-600 mb-6">
              Entre em contato conosco para esclarecimentos.
            </p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center gap-2 text-lg font-bold underline decoration-yellow-400 decoration-2 hover:bg-yellow-400 px-2 py-1 transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default GRVPage;
