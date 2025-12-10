import { Link } from 'react-router-dom';
import { Shield, FileText, Download, Scale, AlertTriangle } from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Badge, Button } from '../components/ui';
import { CONTACT_INFO, SITE_CONFIG } from '../data/siteData';

const EthicsPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <Badge variant="default" className="mb-6">
                Regulamentação
              </Badge>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
                CÓDIGO DE<br />
                <span className="text-yellow-400">ÉTICA</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                O Código de Ética do Live Marketing estabelece as diretrizes de conduta profissional para todo o setor, garantindo relações transparentes e sustentáveis entre agências, clientes e fornecedores.
              </p>
            </div>

            <div className="flex flex-col justify-center">
              <div className="p-8 bg-gray-50 border-2 border-black">
                <Shield size={48} className="mb-6" />
                <h3 className="text-2xl font-black mb-4">Download do Código</h3>
                <p className="text-gray-600 mb-6">
                  Acesse o documento completo com todas as diretrizes éticas do setor de Live Marketing.
                </p>
                <a
                  href="https://ampro.com.br/wp-content/uploads/2024/07/codigo-de-etica.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
                >
                  <Download size={18} />
                  Baixar PDF
                </a>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Principles */}
      <Section background="black" paddingY="lg">
        <Container>
          <h2 className="text-3xl font-black text-white text-center mb-12">
            Princípios <span className="text-yellow-400">Fundamentais</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 border border-white/20 text-white">
              <div className="w-12 h-12 bg-yellow-400 text-black flex items-center justify-center mb-4">
                <Scale size={24} />
              </div>
              <h3 className="font-black text-lg mb-2">Transparência</h3>
              <p className="text-sm text-gray-400">
                Clareza nas relações comerciais e comunicação honesta com todas as partes.
              </p>
            </div>

            <div className="p-6 border border-white/20 text-white">
              <div className="w-12 h-12 bg-yellow-400 text-black flex items-center justify-center mb-4">
                <Shield size={24} />
              </div>
              <h3 className="font-black text-lg mb-2">Integridade</h3>
              <p className="text-sm text-gray-400">
                Compromisso com práticas íntegras e respeito às leis e regulamentações.
              </p>
            </div>

            <div className="p-6 border border-white/20 text-white">
              <div className="w-12 h-12 bg-yellow-400 text-black flex items-center justify-center mb-4">
                <FileText size={24} />
              </div>
              <h3 className="font-black text-lg mb-2">Responsabilidade</h3>
              <p className="text-sm text-gray-400">
                Cumprimento de compromissos assumidos e responsabilização por ações.
              </p>
            </div>

            <div className="p-6 border border-white/20 text-white">
              <div className="w-12 h-12 bg-yellow-400 text-black flex items-center justify-center mb-4">
                <AlertTriangle size={24} />
              </div>
              <h3 className="font-black text-lg mb-2">Sustentabilidade</h3>
              <p className="text-sm text-gray-400">
                Práticas que promovam o desenvolvimento sustentável do setor.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* What's Covered */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black tracking-tighter mb-8 text-center">
              O que o Código aborda
            </h2>

            <div className="space-y-4">
              <div className="p-6 bg-gray-50 border-l-4 border-yellow-400">
                <h3 className="font-black text-lg mb-2">Relações com Clientes</h3>
                <p className="text-gray-600">
                  Diretrizes para concorrências, precificação, prazos de pagamento e expectativas de entrega.
                </p>
              </div>

              <div className="p-6 bg-gray-50 border-l-4 border-black">
                <h3 className="font-black text-lg mb-2">Relações entre Agências</h3>
                <p className="text-gray-600">
                  Práticas de concorrência leal, respeito à propriedade intelectual e confidencialidade.
                </p>
              </div>

              <div className="p-6 bg-gray-50 border-l-4 border-yellow-400">
                <h3 className="font-black text-lg mb-2">Relações com Fornecedores</h3>
                <p className="text-gray-600">
                  Condições de pagamento, acordos contratuais e tratamento justo em todas as negociações.
                </p>
              </div>

              <div className="p-6 bg-gray-50 border-l-4 border-black">
                <h3 className="font-black text-lg mb-2">Relações Trabalhistas</h3>
                <p className="text-gray-600">
                  Respeito aos direitos trabalhistas, diversidade, inclusão e ambiente de trabalho saudável.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Denuncie+ */}
      <Section background="gray" paddingY="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <AlertTriangle size={48} className="mx-auto mb-6 text-yellow-600" />
            <h2 className="text-3xl font-black tracking-tighter mb-6">
              Canal Denuncie +
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              A AMPRO disponibiliza um canal confidencial para reportar questões éticas, problemas em concorrências e prazos de pagamento. Sua identidade será preservada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button as={Link} to="/denunciemais">
                Acessar Canal
              </Button>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors border-2 border-black"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Documents */}
      <Section background="white" paddingY="lg">
        <Container>
          <h2 className="text-2xl font-black tracking-tighter mb-8 text-center">
            Documentos Relacionados
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <a
              href="https://ampro.com.br/wp-content/uploads/2019/08/Principios_AMPRO-copy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 border-2 border-black hover:bg-yellow-400 transition-colors group"
            >
              <FileText size={24} className="mb-4" />
              <h3 className="font-black mb-2">Princípios AMPRO</h3>
              <span className="text-sm text-gray-600 group-hover:text-black">PDF Download</span>
            </a>

            <a
              href="https://ampro.com.br/wp-content/uploads/2019/08/guia-aba-relac-live-mkt-cliente-1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 border-2 border-black hover:bg-yellow-400 transition-colors group"
            >
              <FileText size={24} className="mb-4" />
              <h3 className="font-black mb-2">Guia ABA - Boas Práticas</h3>
              <span className="text-sm text-gray-600 group-hover:text-black">PDF Download</span>
            </a>

            <Link
              to="/guias-e-referenciais"
              className="p-6 border-2 border-black hover:bg-black hover:text-white transition-colors group"
            >
              <FileText size={24} className="mb-4" />
              <h3 className="font-black mb-2">Todos os Guias</h3>
              <span className="text-sm text-gray-600 group-hover:text-gray-300">Ver biblioteca completa</span>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default EthicsPage;
