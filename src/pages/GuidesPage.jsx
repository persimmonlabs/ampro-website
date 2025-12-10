import { Link } from 'react-router-dom';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Badge } from '../components/ui';
import { GUIDES_AND_RESOURCES, SITE_CONFIG } from '../data/siteData';

const DocumentCard = ({ title, url, isExternal }) => {
  const fullUrl = url.startsWith('http') ? url : `https://ampro.com.br${url}`;

  return (
    <a
      href={fullUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 bg-white border border-gray-200 hover:border-black hover:shadow-[4px_4px_0px_0px_#000] transition-all group flex items-start gap-4"
    >
      <div className="w-10 h-10 bg-yellow-400 text-black flex items-center justify-center shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
        <FileText size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-sm leading-tight group-hover:underline decoration-yellow-400 decoration-2">
          {title}
        </h4>
        <span className="text-xs text-gray-500 mt-1 inline-flex items-center gap-1">
          {url.includes('.pdf') ? (
            <>
              <Download size={12} /> PDF
            </>
          ) : (
            <>
              <ExternalLink size={12} /> Link
            </>
          )}
        </span>
      </div>
    </a>
  );
};

const GuidesPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <Badge variant="default" className="mb-6">
            Recursos
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            GUIAS E<br />
            <span className="text-yellow-400">REFERENCIAIS</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Oferecemos documentos para apoiar o melhor desenvolvimento de projetos e relações sustentáveis no mercado de Live Marketing.
          </p>
        </Container>
      </Section>

      {/* Notice */}
      <Section background="yellow" paddingY="sm">
        <Container>
          <div className="flex items-center gap-4">
            <FileText size={24} />
            <p className="text-sm font-bold">
              Os documentos abaixo estão disponíveis gratuitamente. Alguns conteúdos exclusivos requerem acesso de associado.
            </p>
          </div>
        </Container>
      </Section>

      {/* Documents by Category */}
      {GUIDES_AND_RESOURCES.map((category, index) => (
        <Section
          key={category.category}
          background={index % 2 === 0 ? 'white' : 'gray'}
          paddingY="lg"
        >
          <Container>
            <h2 className="text-2xl font-black tracking-tighter uppercase mb-8 pb-4 border-b-2 border-black">
              {category.category}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.items.map((item) => (
                <DocumentCard
                  key={item.url}
                  title={item.title}
                  url={item.url}
                />
              ))}
            </div>
          </Container>
        </Section>
      ))}

      {/* GRV Highlight */}
      <Section background="black" paddingY="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <Badge variant="yellow" className="mb-6">
                Documento Oficial
              </Badge>
              <h2 className="text-4xl font-black tracking-tighter mb-6">
                GRV - Guia Referencial de Valores
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                O GRV estabelece parâmetros para prestação de serviços de Marketing de Experiência, auxiliando na negociação e precificação de projetos no setor.
              </p>
              <Link
                to="/grv"
                className="inline-flex items-center gap-2 bg-yellow-400 text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Acessar GRV
                <ExternalLink size={18} />
              </Link>
            </div>

            <div className="bg-white/5 border border-white/20 p-8">
              <h3 className="text-white font-black text-xl mb-4">O que você encontra:</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-400 mt-2 shrink-0" />
                  <span>Modelos de negociação empresarial</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-400 mt-2 shrink-0" />
                  <span>Parâmetros de precificação</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-400 mt-2 shrink-0" />
                  <span>Tabelas referenciais do setor</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-yellow-400 mt-2 shrink-0" />
                  <span>Boas práticas de contratação</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="gray" paddingY="lg">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-black tracking-tighter mb-6">
              Precisa de mais recursos?
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              Associados AMPRO têm acesso a pesquisas exclusivas, relatórios de mercado e conteúdos premium.
            </p>
            <Link
              to="/beneficios"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors border-2 border-black"
            >
              Ver Benefícios de Associado
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default GuidesPage;
