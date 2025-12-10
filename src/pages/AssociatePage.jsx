import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Badge, Button } from '../components/ui';
import {
  CURRENT_PROMO,
  BENEFITS_CATEGORIES,
  TESTIMONIALS,
  CONTACT_INFO,
  FOUR_PILLARS,
  EXTERNAL_PLATFORMS,
} from '../data/siteData';

const AssociatePage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="yellow" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="default" className="mb-6">
              {CURRENT_PROMO.text}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
              ASSOCIE-SE<br />
              À AMPRO
            </h1>
            <p className="text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
              Faça parte da principal associação de Live Marketing do Brasil. Conecte-se com o ecossistema, acesse benefícios exclusivos e fortaleça seu negócio.
            </p>
            <a
              href={EXTERNAL_PLATFORMS.memberPortal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black text-white px-10 py-5 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors text-lg"
            >
              Iniciar Cadastro
              <ExternalLink size={20} />
            </a>
          </div>
        </Container>
      </Section>

      {/* Why Associate */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-black tracking-tighter uppercase mb-8">
                Por que se associar?
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-yellow-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Representação Institucional</h3>
                    <p className="text-gray-600">
                      A AMPRO defende os interesses do setor junto a órgãos governamentais, entidades e mercado.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-yellow-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Rede de Relacionamento Nacional</h3>
                    <p className="text-gray-600">
                      Acesso a centenas de associados em todo o Brasil para networking e oportunidades de negócio.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-yellow-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Capacitação e Conhecimento</h3>
                    <p className="text-gray-600">
                      Eventos, cursos, guias e pesquisas exclusivas para desenvolvimento profissional.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-yellow-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Credibilidade no Mercado</h3>
                    <p className="text-gray-600">
                      Selo de associado AMPRO reconhecido por clientes e parceiros em todo o país.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-yellow-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-1">Parcerias Estratégicas</h3>
                    <p className="text-gray-600">
                      Descontos exclusivos em seguros, educação, imagens e outros serviços.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              {/* Testimonial Card */}
              <div className="bg-black text-white p-8 mb-8">
                <p className="text-lg italic mb-6">
                  "{TESTIMONIALS[0].quote}"
                </p>
                <span className="font-bold text-yellow-400">— {TESTIMONIALS[0].name}</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-gray-50 border-l-4 border-yellow-400">
                  <span className="text-4xl font-black">30+</span>
                  <p className="text-sm text-gray-600 mt-1">Anos de história</p>
                </div>
                <div className="p-6 bg-gray-50 border-l-4 border-black">
                  <span className="text-4xl font-black">6</span>
                  <p className="text-sm text-gray-600 mt-1">Diretorias setoriais</p>
                </div>
                <div className="p-6 bg-gray-50 border-l-4 border-black">
                  <span className="text-4xl font-black">4</span>
                  <p className="text-sm text-gray-600 mt-1">Pilares de atuação</p>
                </div>
                <div className="p-6 bg-gray-50 border-l-4 border-yellow-400">
                  <span className="text-4xl font-black">10+</span>
                  <p className="text-sm text-gray-600 mt-1">Benefícios exclusivos</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Benefits Preview */}
      <Section background="gray" paddingY="lg">
        <Container>
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-12 text-center">
            Principais Benefícios
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS_CATEGORIES.slice(0, 6).map((benefit) => (
              <div
                key={benefit.id}
                className="p-6 bg-white border border-gray-200 hover:border-black hover:shadow-[4px_4px_0px_0px_#000] transition-all"
              >
                <h3 className="font-black text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/beneficios"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest underline decoration-2 hover:bg-black hover:text-white px-2 py-1 transition-colors"
            >
              Ver todos os benefícios
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </Section>

      {/* How to Associate */}
      <Section background="white" paddingY="lg">
        <Container size="sm">
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-12 text-center">
            Como se Associar
          </h2>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center font-black text-xl shrink-0">
                1
              </div>
              <div>
                <h3 className="font-black text-lg mb-2">Acesse o Portal</h3>
                <p className="text-gray-600">
                  Clique no botão "Iniciar Cadastro" e acesse o portal de associação da AMPRO.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center font-black text-xl shrink-0">
                2
              </div>
              <div>
                <h3 className="font-black text-lg mb-2">Preencha os Dados</h3>
                <p className="text-gray-600">
                  Complete o formulário com as informações da sua empresa ou como pessoa física.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center font-black text-xl shrink-0">
                3
              </div>
              <div>
                <h3 className="font-black text-lg mb-2">Aguarde Aprovação</h3>
                <p className="text-gray-600">
                  Nossa equipe analisará o cadastro e entrará em contato sobre o plano de associação.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-xl shrink-0">
                4
              </div>
              <div>
                <h3 className="font-black text-lg mb-2">Comece a Aproveitar</h3>
                <p className="text-gray-600">
                  Acesse todos os benefícios, participe de eventos e conecte-se com o ecossistema.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="black" paddingY="lg">
        <Container>
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
              Pronto para fazer parte?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-xl mx-auto">
              {CURRENT_PROMO.text} para novos associados. Aproveite esta oportunidade!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={EXTERNAL_PLATFORMS.memberPortal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-10 py-5 font-bold uppercase tracking-widest hover:bg-white transition-colors"
              >
                Associe-se Agora
                <ExternalLink size={20} />
              </a>
              <Link
                to="/contato"
                className="inline-flex items-center justify-center gap-2 bg-transparent text-white px-10 py-5 font-bold uppercase tracking-widest border-2 border-white hover:bg-white hover:text-black transition-colors"
              >
                Falar com a AMPRO
              </Link>
            </div>

            <p className="text-gray-500 text-sm mt-8">
              Dúvidas? Entre em contato:{' '}
              <a href={`mailto:${CONTACT_INFO.email}`} className="text-yellow-400 hover:underline">
                {CONTACT_INFO.email}
              </a>
            </p>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default AssociatePage;
