import { Link } from 'react-router-dom';
import {
  Shield,
  GraduationCap,
  Scale,
  Briefcase,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { Container, Section, Badge } from '../ui';
import { FOUR_PILLARS, EXTERNAL_PLATFORMS } from '../../data/siteData';

const iconMap = {
  Shield: Shield,
  GraduationCap: GraduationCap,
  Scale: Scale,
  Briefcase: Briefcase,
};

const ListItem = ({ text }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 size={16} className="text-black mt-1 shrink-0" />
    <span className="text-sm font-medium">{text}</span>
  </li>
);

const PillarsGrid = () => {
  return (
    <Section background="white" paddingY="lg" id="pilares">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-black pb-6">
          <h2 className="text-4xl font-black tracking-tighter uppercase">
            Nossos Pilares
          </h2>
          <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mt-4 md:mt-0">
            Arquitetura de Valor
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-black">
          {/* Pillar 1 - Large (Reputação) */}
          <div className="md:col-span-2 p-8 md:p-10 border-r border-b border-black hover:bg-yellow-50 transition-colors group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp size={200} />
            </div>

            <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6">
              <Shield size={24} />
            </div>

            <h3 className="text-3xl font-black mb-4 uppercase">
              {FOUR_PILLARS[0].title}
            </h3>

            <p className="max-w-md text-gray-700 font-medium mb-8">
              {FOUR_PILLARS[0].description}. Defendemos a credibilidade e os interesses do setor através de representação institucional forte e advocacy contínuo.
            </p>

            <ul className="space-y-3 mb-8">
              <ListItem text="Representação perante órgãos públicos" />
              <ListItem text="Defesa dos interesses do setor" />
              <ListItem text="Código de Ética do Live Marketing" />
            </ul>

            <Link
              to="/codigo-de-etica"
              className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:bg-black hover:text-white px-2 -mx-2 transition-all"
            >
              Ver Código de Ética
            </Link>
          </div>

          {/* Pillar 2 - Educação */}
          <div className="p-8 md:p-10 border-r border-b border-black hover:bg-black hover:text-white transition-colors group">
            <div className="w-12 h-12 bg-yellow-400 text-black flex items-center justify-center mb-6 group-hover:bg-white">
              <GraduationCap size={24} />
            </div>

            <h3 className="text-2xl font-black mb-4 uppercase">
              {FOUR_PILLARS[1].title}
            </h3>

            <p className="text-sm font-medium mb-6 opacity-80">
              {FOUR_PILLARS[1].description}. Cursos, eventos e conteúdos para capacitação contínua.
            </p>

            <div className="mt-auto pt-4 border-t border-current opacity-50 text-xs uppercase tracking-widest">
              Guias e Referenciais
            </div>
          </div>

          {/* Pillar 3 - Regulamentação */}
          <div className="p-8 md:p-10 border-r border-b border-black hover:bg-black hover:text-white transition-colors group">
            <div className="w-12 h-12 bg-yellow-400 text-black flex items-center justify-center mb-6 group-hover:bg-white">
              <Scale size={24} />
            </div>

            <h3 className="text-2xl font-black mb-4 uppercase">
              {FOUR_PILLARS[2].title}
            </h3>

            <p className="text-sm font-medium mb-6 opacity-80">
              {FOUR_PILLARS[2].description}. Advocacy e relações governamentais.
            </p>

            <div className="mt-auto pt-4 border-t border-current opacity-50 text-xs uppercase tracking-widest">
              Relações Institucionais
            </div>
          </div>

          {/* Pillar 4 - Negócios */}
          <div className="p-8 md:p-10 border-r border-b border-black hover:bg-black hover:text-white transition-colors group">
            <div className="w-12 h-12 bg-yellow-400 text-black flex items-center justify-center mb-6 group-hover:bg-white">
              <Briefcase size={24} />
            </div>

            <h3 className="text-2xl font-black mb-4 uppercase">
              {FOUR_PILLARS[3].title}
            </h3>

            <p className="text-sm font-medium mb-6 opacity-80">
              {FOUR_PILLARS[3].description}. Networking e oportunidades de crescimento.
            </p>

            <div className="mt-auto pt-4 border-t border-current opacity-50 text-xs uppercase tracking-widest">
              Rede Nacional
            </div>
          </div>

          {/* AMPRO Awards Highlight */}
          <div className="p-8 md:p-10 border-r border-b border-black bg-yellow-400 flex flex-col justify-center items-center text-center">
            <h3 className="text-4xl font-black mb-4 leading-none">
              AMPRO<br />AWARDS
            </h3>

            <Badge variant="default" size="md" className="mb-6">
              25 Anos de Premiação
            </Badge>

            <p className="text-sm font-bold mb-6 max-w-xs">
              O maior prêmio de Live Marketing do Brasil. Reconhecendo cases, profissionais e empresas.
            </p>

            <a
              href={EXTERNAL_PLATFORMS.awards.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white border-2 border-black text-black py-3 font-bold uppercase hover:bg-black hover:text-white transition-colors text-center"
            >
              Acessar Site
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default PillarsGrid;
