import { Link } from 'react-router-dom';
import { Users, Target, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Layout } from '../components/layout';
import { Container, Section, Badge, Button } from '../components/ui';
import { SECTOR_DIRECTORATES, CONTACT_INFO } from '../data/siteData';

const DirectorateSection = ({ directorate, isExpanded, onToggle }) => {
  return (
    <div className="border-2 border-black">
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white hover:bg-gray-50 transition-colors text-left"
      >
        <div className="flex-1">
          <h3 className="text-2xl font-black uppercase mb-2">{directorate.name}</h3>
          <p className="text-gray-600 text-sm max-w-2xl">{directorate.mission}</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm">
            <Users size={16} />
            <span className="font-bold">{directorate.memberCount} membros</span>
          </div>
          <ChevronDown
            size={24}
            className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </div>
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t-2 border-black">
          {/* VP Info */}
          <div className="p-6 md:p-8 bg-yellow-400">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest mb-1 block">
                  Vice-Presidente
                </span>
                <h4 className="text-xl font-black">{directorate.vp.name}</h4>
                {directorate.vp.company && (
                  <span className="text-sm font-medium">{directorate.vp.company}</span>
                )}
              </div>

              {/* ESG Sub-Leaders */}
              {directorate.subLeaders && (
                <div className="md:ml-auto flex flex-wrap gap-4">
                  {directorate.subLeaders.map((leader) => (
                    <div key={leader.area} className="bg-black/10 px-4 py-2">
                      <span className="text-xs font-bold uppercase block">{leader.area}</span>
                      <span className="text-sm font-bold">{leader.name}</span>
                      <span className="text-xs block">{leader.company}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Contact & Actions */}
          <div className="p-6 md:p-8 bg-gray-50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-sm text-gray-600">
              Quer participar deste comitê? Entre em contato conosco.
            </p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-sm font-bold uppercase tracking-widest underline decoration-2 hover:bg-black hover:text-white px-2 py-1 transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

const DirectoratesPage = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <Badge variant="default" className="mb-6">
            Comitês Especializados
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            DIRETORIAS<br />
            <span className="text-yellow-400">SETORIAIS</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Comitês especializados que trabalham em diferentes aspectos da indústria de Live Marketing, desenvolvendo melhores práticas e representando os interesses de cada segmento.
          </p>
        </Container>
      </Section>

      {/* Overview Stats */}
      <Section background="black" paddingY="md">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
            <div className="text-center">
              <span className="text-4xl md:text-5xl font-black text-yellow-400">
                {SECTOR_DIRECTORATES.length}
              </span>
              <p className="text-sm text-gray-400 mt-1">Diretorias</p>
            </div>
            <div className="text-center">
              <span className="text-4xl md:text-5xl font-black">
                {SECTOR_DIRECTORATES.reduce((acc, d) => acc + d.memberCount, 0)}+
              </span>
              <p className="text-sm text-gray-400 mt-1">Membros Totais</p>
            </div>
            <div className="text-center">
              <span className="text-4xl md:text-5xl font-black text-yellow-400">
                {SECTOR_DIRECTORATES.length}
              </span>
              <p className="text-sm text-gray-400 mt-1">Vice-Presidentes</p>
            </div>
            <div className="text-center">
              <span className="text-4xl md:text-5xl font-black">Nacional</span>
              <p className="text-sm text-gray-400 mt-1">Atuação</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Directorates List */}
      <Section background="gray" paddingY="lg">
        <Container>
          <div className="space-y-4">
            {SECTOR_DIRECTORATES.map((directorate) => (
              <DirectorateSection
                key={directorate.id}
                directorate={directorate}
                isExpanded={expandedId === directorate.id}
                onToggle={() => toggleExpand(directorate.id)}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section background="yellow" paddingY="lg">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-6">
              Quer participar de um comitê?
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto">
              Entre em contato conosco para saber mais sobre como participar das diretorias setoriais.
            </p>
            <Button as={Link} to="/contato">
              Entrar em Contato
            </Button>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default DirectoratesPage;
