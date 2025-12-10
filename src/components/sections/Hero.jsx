import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Container } from '../ui';
import { SITE_CONFIG } from '../../data/siteData';

const Hero = () => {
  return (
    <section className="pt-32 lg:pt-40">
      {/* Navy Hero Section */}
      <div className="bg-ampro-navy text-white py-16 md:py-24">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo at top */}
            <img
              src="/logo.png"
              alt="AMPRO"
              className="h-16 md:h-20 w-auto mx-auto mb-8 brightness-0 invert"
            />

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
              Associe-se à AMPRO e transforme sua jornada no live marketing.
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
              Capacitação contínua, reputação sólida, vantagens reais.
              <br />
              Com a AMPRO, você ganha voz, valor e visibilidade.
            </p>

            <Link
              to="/associe-se"
              className="inline-flex items-center gap-2 px-10 py-4 bg-ampro-yellow text-ampro-navy font-bold text-lg rounded-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Quero ser AMPRO
              <ArrowRight size={20} />
            </Link>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-10">
              <span className="w-3 h-3 rounded-full bg-white"></span>
              <span className="w-3 h-3 rounded-full bg-white/40"></span>
              <span className="w-3 h-3 rounded-full bg-white/40"></span>
              <span className="w-3 h-3 rounded-full bg-white/40"></span>
            </div>
          </div>
        </Container>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-8 border-b border-gray-200">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-ampro-navy">
                {SITE_CONFIG.yearsOfExperience}+
              </div>
              <div className="text-sm text-gray-600 font-medium mt-1">
                Anos de Atuação
              </div>
              <div className="text-xs text-ampro-blue font-bold mt-1">
                Desde 1993
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-ampro-navy">
                Nacional
              </div>
              <div className="text-sm text-gray-600 font-medium mt-1">
                Cobertura
              </div>
              <div className="text-xs text-ampro-blue font-bold mt-1">
                Todo o Brasil
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-ampro-navy">
                6
              </div>
              <div className="text-sm text-gray-600 font-medium mt-1">
                Diretorias
              </div>
              <div className="text-xs text-ampro-blue font-bold mt-1">
                Setoriais
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-ampro-navy">
                4
              </div>
              <div className="text-sm text-gray-600 font-medium mt-1">
                Pilares
              </div>
              <div className="text-xs text-ampro-blue font-bold mt-1">
                Estratégicos
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Scroll indicator */}
      <div className="bg-white py-4">
        <Container>
          <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
            <span className="font-medium">Nossos Pilares</span>
            <ArrowDown size={16} className="animate-bounce" />
          </div>
        </Container>
      </div>
    </section>
  );
};

export default Hero;
