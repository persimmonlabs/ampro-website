import { Link } from 'react-router-dom';
import {
  FileText,
  Shield,
  Users,
  Scale,
  Network,
  Briefcase,
  Calendar,
  Zap,
  Trophy,
  Handshake,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Badge, Button } from '../components/ui';
import {
  BENEFITS_CATEGORIES,
  CURRENT_PROMO,
  TESTIMONIALS,
  PARTNERSHIPS,
  EXTERNAL_PLATFORMS,
  FOUR_PILLARS,
} from '../data/siteData';

const iconMap = {
  FileText: FileText,
  Shield: Shield,
  Users: Users,
  Scale: Scale,
  Network: Network,
  Briefcase: Briefcase,
  Calendar: Calendar,
  Zap: Zap,
  Trophy: Trophy,
  Handshake: Handshake,
  Gavel: Scale,
};

const BenefitDetailCard = ({ benefit, index }) => {
  const Icon = iconMap[benefit.icon] || FileText;
  const isEven = index % 2 === 0;

  return (
    <div className={`p-8 border-2 border-black ${isEven ? 'bg-white' : 'bg-gray-50'} hover:shadow-[4px_4px_0px_0px_#000] transition-all`}>
      <div className="flex items-start gap-6">
        <div className="w-14 h-14 bg-yellow-400 text-black flex items-center justify-center shrink-0">
          <Icon size={28} />
        </div>
        <div>
          <h3 className="text-xl font-black uppercase mb-3">{benefit.title}</h3>
          <p className="text-gray-600">{benefit.description}</p>
        </div>
      </div>
    </div>
  );
};

const BenefitsPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <Badge variant="yellow" className="mb-6">
                {CURRENT_PROMO.text}
              </Badge>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
                BENEFÍCIOS<br />
                <span className="text-yellow-400">PARA ASSOCIADOS</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Fazer parte da AMPRO é participar de uma associação acolhedora e plural, com valores baseados na união, lealdade, respeito, sustentabilidade e ousadia.
              </p>
              <Button as={Link} to="/associe-se" size="lg">
                Associe-se Agora
                <ArrowUpRight size={18} />
              </Button>
            </div>

            <div className="flex flex-col justify-center">
              {/* Testimonial */}
              <div className="bg-black text-white p-8">
                <p className="text-lg italic mb-6">
                  "{TESTIMONIALS[1].quote}"
                </p>
                <span className="font-bold text-yellow-400">— {TESTIMONIALS[1].name}</span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Four Pillars */}
      <Section background="black" paddingY="md">
        <Container>
          <h2 className="text-xl font-black text-white uppercase tracking-widest mb-8 text-center">
            Nossos Pilares de Atuação
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FOUR_PILLARS.map((pillar) => (
              <div key={pillar.id} className="p-4 border border-white/20 text-center">
                <h3 className="text-white font-bold text-sm uppercase">{pillar.titleShort}</h3>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* All Benefits */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">
              Todos os Benefícios
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Mais de 10 categorias de benefícios exclusivos para associados AMPRO.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BENEFITS_CATEGORIES.map((benefit, index) => (
              <BenefitDetailCard key={benefit.id} benefit={benefit} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Strategic Partnerships */}
      <Section background="gray" paddingY="lg">
        <Container>
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-12 text-center">
            Parcerias Estratégicas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* AFFINITE */}
            <div className="p-6 bg-white border-2 border-black">
              <h3 className="font-black text-xl mb-4">{PARTNERSHIPS.affinite.name}</h3>
              <Badge variant="yellow" className="mb-4">{PARTNERSHIPS.affinite.discount}</Badge>
              <p className="text-sm text-gray-600 mb-4">
                Seguros para eventos: Responsabilidade Civil, Equipamentos, Acidentes Pessoais, Viagem, Cancelamento.
              </p>
              <div className="text-sm">
                <p><strong>Contato:</strong> {PARTNERSHIPS.affinite.contact}</p>
                <p><strong>Tel:</strong> {PARTNERSHIPS.affinite.phone}</p>
                <a
                  href={PARTNERSHIPS.affinite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-600 font-bold inline-flex items-center gap-1 mt-2"
                >
                  Visitar Site <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* FECAP */}
            <div className="p-6 bg-white border-2 border-black">
              <h3 className="font-black text-xl mb-4">{PARTNERSHIPS.fecap.name}</h3>
              <Badge variant="yellow" className="mb-4">{PARTNERSHIPS.fecap.discount}</Badge>
              <ul className="text-sm text-gray-600 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                  Cursos de graduação
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                  Cursos de extensão
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                  Pós-graduação e MBA
                </li>
              </ul>
            </div>

            {/* Getty Images */}
            <div className="p-6 bg-white border-2 border-black">
              <h3 className="font-black text-xl mb-4">{PARTNERSHIPS.gettyImages.name}</h3>
              <div className="space-y-2 mb-4">
                <Badge variant="yellow">{PARTNERSHIPS.gettyImages.discountIStock} iStock</Badge>
                <Badge variant="default" className="ml-2">{PARTNERSHIPS.gettyImages.discountGetty} Getty</Badge>
              </div>
              <p className="text-sm text-gray-600">
                Descontos exclusivos para compra de imagens e conteúdo visual.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* External Platforms */}
      <Section background="white" paddingY="lg">
        <Container>
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-12 text-center">
            Plataformas Exclusivas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.values(EXTERNAL_PLATFORMS).map((platform) => (
              <a
                key={platform.url}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-gray-50 border-2 border-black hover:bg-yellow-400 transition-colors group"
              >
                <h3 className="font-black text-xl mb-2">{platform.name}</h3>
                <p className="text-sm text-gray-600 group-hover:text-black mb-4">
                  {platform.description}
                </p>
                <span className="text-sm font-bold uppercase tracking-widest inline-flex items-center gap-2 group-hover:underline">
                  Acessar <ExternalLink size={14} />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="yellow" paddingY="lg">
        <Container>
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
              Pronto para ter acesso a tudo isso?
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto">
              {CURRENT_PROMO.text} para novos associados. Não perca esta oportunidade!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button as={Link} to="/associe-se" size="lg">
                Associe-se Agora
                <ArrowUpRight size={18} />
              </Button>
              <Button as={Link} to="/contato" variant="outline" size="lg">
                Falar com a AMPRO
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default BenefitsPage;
