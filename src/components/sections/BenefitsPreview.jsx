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
} from 'lucide-react';
import { Container, Section, Button, Badge } from '../ui';
import { BENEFITS_CATEGORIES, CURRENT_PROMO, TESTIMONIALS } from '../../data/siteData';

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
  Gavel: Scale, // Fallback
};

const BenefitCard = ({ title, description, icon }) => {
  const Icon = iconMap[icon] || FileText;

  return (
    <div className="p-6 border border-gray-200 hover:border-black hover:shadow-[4px_4px_0px_0px_#000] transition-all group">
      <div className="w-10 h-10 bg-yellow-400 text-black flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
        <Icon size={20} />
      </div>
      <h4 className="font-black text-lg mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
};

const BenefitsPreview = () => {
  // Show only first 6 benefits
  const displayedBenefits = BENEFITS_CATEGORIES.slice(0, 6);

  return (
    <Section background="white" paddingY="lg" id="beneficios">
      <Container>
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <Badge variant="yellow" className="mb-4">
              {CURRENT_PROMO.text}
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6">
              Por que ser<br />Associado?
            </h2>
            <p className="text-lg text-gray-600 max-w-lg">
              Fazer parte da AMPRO é participar de uma associação acolhedora e plural, com valores baseados na união, lealdade, respeito, sustentabilidade e ousadia.
            </p>
          </div>

          <div className="flex flex-col justify-end">
            {/* Testimonial */}
            <div className="bg-gray-50 p-6 border-l-4 border-yellow-400">
              <p className="text-gray-700 italic mb-4">
                "{TESTIMONIALS[0].quote}"
              </p>
              <span className="font-bold text-sm">— {TESTIMONIALS[0].name}</span>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedBenefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              title={benefit.title}
              description={benefit.description}
              icon={benefit.icon}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between p-8 bg-yellow-400 border-2 border-black">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-black mb-2">Pronto para fazer parte?</h3>
            <p className="text-sm font-medium">
              Mais de 10 categorias de benefícios para impulsionar seu negócio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button as={Link} to="/beneficios" variant="outline">
              Ver Todos os Benefícios
            </Button>
            <Button as={Link} to="/associe-se" variant="primary">
              Associe-se Agora
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default BenefitsPreview;
