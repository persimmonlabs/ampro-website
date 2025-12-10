import { Link } from 'react-router-dom';
import { Layout } from '../components/layout';
import { Container, Section, Badge } from '../components/ui';
import { LEADERSHIP, SITE_CONFIG } from '../data/siteData';

const PersonCard = ({ name, role, company, variant = 'default' }) => {
  const variants = {
    default: 'bg-white border-2 border-black',
    highlight: 'bg-yellow-400 border-2 border-black',
    dark: 'bg-black text-white border-2 border-black',
  };

  return (
    <div className={`p-6 ${variants[variant]} hover:shadow-[4px_4px_0px_0px_#000] transition-all`}>
      {role && (
        <span className={`text-xs font-bold uppercase tracking-widest mb-2 block ${variant === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          {role}
        </span>
      )}
      <h4 className="font-black text-lg mb-1">{name}</h4>
      {company && (
        <span className={`text-sm ${variant === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
          {company}
        </span>
      )}
    </div>
  );
};

const StructurePage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <Badge variant="default" className="mb-6">
            Governança
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            ESTRUTURA<br />
            <span className="text-yellow-400">ORGANIZACIONAL</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Conheça as pessoas que lideram a AMPRO e trabalham pela evolução do Live Marketing no Brasil.
          </p>
        </Container>
      </Section>

      {/* Conselho Deliberativo Permanente */}
      <Section background="gray" paddingY="lg">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
              Conselho Deliberativo Permanente
            </h2>
            <p className="text-gray-600">
              {LEADERSHIP.conselhoPermanente.length + 1} membros que orientam as diretrizes estratégicas da associação.
            </p>
          </div>

          {/* Presidente do Conselho */}
          <div className="mb-8">
            <PersonCard
              name={LEADERSHIP.conselhoPresidente.name}
              role="Presidente do Conselho"
              company={LEADERSHIP.conselhoPresidente.company}
              variant="highlight"
            />
          </div>

          {/* Membros */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {LEADERSHIP.conselhoPermanente.map((member) => (
              <PersonCard
                key={member.name}
                name={member.name}
                company={member.company}
              />
            ))}
          </div>

          {/* Conselho Temporário */}
          {LEADERSHIP.conselhoTemporario.length > 0 && (
            <div className="mt-12">
              <h3 className="text-xl font-black tracking-tighter uppercase mb-6">
                Conselho Deliberativo Temporário
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {LEADERSHIP.conselhoTemporario.map((member) => (
                  <PersonCard
                    key={member.name}
                    name={member.name}
                    company={member.company}
                  />
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>

      {/* Diretoria */}
      <Section background="white" paddingY="lg">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
              Diretoria Executiva
            </h2>
            <p className="text-gray-600">
              A liderança executiva que conduz as operações da AMPRO.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PersonCard
              name={LEADERSHIP.diretoria.presidente.name}
              role={LEADERSHIP.diretoria.presidente.role}
              variant="dark"
            />
            <PersonCard
              name={LEADERSHIP.diretoria.vpRegional.name}
              role={LEADERSHIP.diretoria.vpRegional.role}
              company={LEADERSHIP.diretoria.vpRegional.company}
            />
            <PersonCard
              name={LEADERSHIP.diretoria.vpNacional.name}
              role={LEADERSHIP.diretoria.vpNacional.role}
              company={LEADERSHIP.diretoria.vpNacional.company}
            />
            <PersonCard
              name={LEADERSHIP.diretoria.vpFinanceiro.name}
              role={LEADERSHIP.diretoria.vpFinanceiro.role}
              company={LEADERSHIP.diretoria.vpFinanceiro.company}
            />
          </div>
        </Container>
      </Section>

      {/* Equipe Executiva */}
      <Section background="gray" paddingY="lg">
        <Container>
          <div className="mb-12">
            <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
              Equipe Executiva
            </h2>
            <p className="text-gray-600">
              Profissionais dedicados ao funcionamento diário da associação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LEADERSHIP.equipeExecutiva.map((member) => (
              <PersonCard
                key={member.name}
                name={member.name}
                role={member.role}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Link to Diretorias */}
      <Section background="black" paddingY="md">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h3 className="text-2xl font-black mb-2">Diretorias Setoriais</h3>
              <p className="text-gray-400">
                Conheça os comitês especializados que atuam em cada segmento do Live Marketing.
              </p>
            </div>
            <Link
              to="/diretorias-setoriais"
              className="px-8 py-4 bg-yellow-400 text-black font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              Ver Diretorias
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default StructurePage;
