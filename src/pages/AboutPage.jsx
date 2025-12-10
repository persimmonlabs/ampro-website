import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Users, Target } from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Button, Badge } from '../components/ui';
import {
  SITE_CONFIG,
  MISSION_VISION_VALUES,
  WHAT_IS_LIVE_MARKETING,
  FOUR_PILLARS,
  CONTACT_INFO,
  LEADERSHIP,
} from '../data/siteData';

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <Badge variant="yellow" className="mb-6">
                Desde {SITE_CONFIG.foundedYear}
              </Badge>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-8">
                SOBRE A<br />
                <span className="text-yellow-400">AMPRO</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Há {SITE_CONFIG.yearsOfExperience} anos, a AMPRO atua de forma incansável na defesa dos interesses do setor de Live Marketing, promovendo ações estratégicas, fortalecendo relações institucionais e contribuindo para a evolução sustentável do mercado.
              </p>
            </div>

            <div className="flex flex-col justify-end">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-gray-50 border-l-4 border-yellow-400">
                  <Calendar size={24} className="mb-4 text-yellow-600" />
                  <span className="text-4xl font-black">{SITE_CONFIG.yearsOfExperience}+</span>
                  <p className="text-sm text-gray-600 mt-1">Anos de história</p>
                </div>
                <div className="p-6 bg-gray-50 border-l-4 border-black">
                  <MapPin size={24} className="mb-4" />
                  <span className="text-4xl font-black">Nacional</span>
                  <p className="text-sm text-gray-600 mt-1">Atuação em todo Brasil</p>
                </div>
                <div className="p-6 bg-gray-50 border-l-4 border-black">
                  <Users size={24} className="mb-4" />
                  <span className="text-4xl font-black">6</span>
                  <p className="text-sm text-gray-600 mt-1">Diretorias setoriais</p>
                </div>
                <div className="p-6 bg-gray-50 border-l-4 border-yellow-400">
                  <Target size={24} className="mb-4 text-yellow-600" />
                  <span className="text-4xl font-black">4</span>
                  <p className="text-sm text-gray-600 mt-1">Pilares estratégicos</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* What is Live Marketing */}
      <Section background="black" paddingY="lg">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-8">
              O QUE É <span className="text-yellow-400">LIVE MARKETING?</span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              {WHAT_IS_LIVE_MARKETING}
            </p>
          </div>
        </Container>
      </Section>

      {/* Mission, Vision, Values */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-black">
            {/* Mission */}
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                Missão
              </h3>
              <p className="text-lg font-medium leading-relaxed">
                {MISSION_VISION_VALUES.mission}
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black bg-yellow-400">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4">
                Visão
              </h3>
              <p className="text-lg font-bold leading-relaxed">
                {MISSION_VISION_VALUES.vision}
              </p>
            </div>

            {/* Values */}
            <div className="p-8 md:p-12">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                Valores
              </h3>
              <div className="flex flex-wrap gap-2">
                {MISSION_VISION_VALUES.values.map((value) => (
                  <span
                    key={value}
                    className="px-3 py-1 bg-black text-white font-bold text-sm uppercase"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Four Pillars */}
      <Section background="gray" paddingY="lg">
        <Container>
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-12 text-center">
            Nossos 4 Pilares
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_PILLARS.map((pillar, index) => (
              <div
                key={pillar.id}
                className="p-6 bg-white border-2 border-black hover:shadow-[4px_4px_0px_0px_#000] transition-all"
              >
                <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center font-black text-2xl mb-4">
                  {index + 1}
                </div>
                <h3 className="font-black text-xl uppercase mb-3">{pillar.titleShort}</h3>
                <p className="text-gray-600 text-sm">{pillar.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Leadership Preview */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-black pb-6">
            <div>
              <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">
                Liderança
              </h2>
              <p className="text-gray-600">
                Conheça quem lidera a AMPRO
              </p>
            </div>
            <Link
              to="/estrutura-organizacional"
              className="text-sm font-bold uppercase underline decoration-2 hover:bg-black hover:text-white px-2 py-1 transition-colors mt-4 md:mt-0"
            >
              Ver Estrutura Completa
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Presidente Conselho */}
            <div className="p-6 bg-yellow-400 border-2 border-black">
              <span className="text-xs font-bold uppercase tracking-widest mb-2 block">
                Presidente do Conselho
              </span>
              <h4 className="font-black text-xl mb-1">
                {LEADERSHIP.conselhoPresidente.name}
              </h4>
              <span className="text-sm">{LEADERSHIP.conselhoPresidente.company}</span>
            </div>

            {/* Presidente Executiva */}
            <div className="p-6 bg-black text-white border-2 border-black">
              <span className="text-xs font-bold uppercase tracking-widest mb-2 block text-gray-400">
                {LEADERSHIP.diretoria.presidente.role}
              </span>
              <h4 className="font-black text-xl">
                {LEADERSHIP.diretoria.presidente.name}
              </h4>
            </div>

            {/* VP Regional */}
            <div className="p-6 border-2 border-black">
              <span className="text-xs font-bold uppercase tracking-widest mb-2 block text-gray-400">
                {LEADERSHIP.diretoria.vpRegional.role}
              </span>
              <h4 className="font-black text-lg mb-1">
                {LEADERSHIP.diretoria.vpRegional.name}
              </h4>
              <span className="text-sm text-gray-600">
                {LEADERSHIP.diretoria.vpRegional.company}
              </span>
            </div>

            {/* VP Nacional */}
            <div className="p-6 border-2 border-black">
              <span className="text-xs font-bold uppercase tracking-widest mb-2 block text-gray-400">
                {LEADERSHIP.diretoria.vpNacional.role}
              </span>
              <h4 className="font-black text-lg mb-1">
                {LEADERSHIP.diretoria.vpNacional.name}
              </h4>
              <span className="text-sm text-gray-600">
                {LEADERSHIP.diretoria.vpNacional.company}
              </span>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="yellow" paddingY="lg">
        <Container>
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">
              Faça parte desta história
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Junte-se a centenas de empresas e profissionais que estão transformando o mercado de Live Marketing no Brasil.
            </p>
            <Button as={Link} to="/associe-se" size="lg">
              Associe-se Agora
              <ArrowUpRight size={18} />
            </Button>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default AboutPage;
