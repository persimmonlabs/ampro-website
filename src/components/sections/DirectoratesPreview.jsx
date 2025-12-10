import { Link } from 'react-router-dom';
import { ArrowUpRight, Users } from 'lucide-react';
import { Container, Section, Button } from '../ui';
import { SECTOR_DIRECTORATES } from '../../data/siteData';

const DirectorateCard = ({ name, vp, mission, memberCount }) => (
  <div className="p-6 border border-black hover:bg-black hover:text-white transition-all group">
    <div className="flex items-start justify-between mb-4">
      <h4 className="font-black text-lg uppercase">{name}</h4>
      <div className="flex items-center gap-1 text-xs font-bold text-gray-500 group-hover:text-gray-300">
        <Users size={14} />
        {memberCount}
      </div>
    </div>

    <p className="text-sm text-gray-600 group-hover:text-gray-300 mb-4 line-clamp-2">
      {mission}
    </p>

    <div className="pt-4 border-t border-current border-opacity-20">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-gray-400">
        VP: {vp.name}
      </span>
      {vp.company && (
        <span className="text-xs text-gray-400 group-hover:text-gray-400 block">
          {vp.company}
        </span>
      )}
    </div>
  </div>
);

const DirectoratesPreview = () => {
  return (
    <Section background="gray" paddingY="lg" id="diretorias">
      <Container>
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-black pb-6">
          <div>
            <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">
              Diretorias Setoriais
            </h2>
            <p className="text-gray-600 max-w-lg">
              Comitês especializados que trabalham em diferentes aspectos da indústria de Live Marketing.
            </p>
          </div>
          <Link
            to="/diretorias-setoriais"
            className="text-sm font-bold uppercase underline decoration-2 hover:bg-black hover:text-white px-2 py-1 transition-colors mt-4 md:mt-0"
          >
            Ver Todas
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECTOR_DIRECTORATES.map((directorate) => (
            <DirectorateCard
              key={directorate.id}
              name={directorate.name}
              vp={directorate.vp}
              mission={directorate.mission}
              memberCount={directorate.memberCount}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Quer participar de um comitê? Entre em contato conosco.
          </p>
          <Button as={Link} to="/contato" variant="outline">
            Participar de um Comitê
            <ArrowUpRight size={16} />
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default DirectoratesPreview;
