import { Link } from 'react-router-dom';
import { Container, Button } from '../ui';
import {
  SITE_CONFIG,
  CONTACT_INFO,
  SOCIAL_LINKS,
  EXTERNAL_PLATFORMS,
  PARTNERSHIPS,
} from '../../data/siteData';

const Footer = () => {
  return (
    <footer className="bg-ampro-navy text-white pt-20 pb-12 border-t-4 border-ampro-yellow">
      <Container>
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <img
              src="/logo.png"
              alt="AMPRO"
              className="h-16 md:h-20 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-xl max-w-md text-gray-400">
              {SITE_CONFIG.yearsOfExperience} anos liderando a evolução do Live Marketing no Brasil. Dados, ética e negócios.
            </p>

            {/* WOB Partnership Badge */}
            <div className="mt-8 flex items-center gap-4">
              <a
                href={PARTNERSHIPS.wob.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-ampro-yellow transition-colors"
              >
                <span className="px-3 py-1 border border-gray-600 text-xs font-bold uppercase tracking-widest">
                  WOB
                </span>
                <span>{PARTNERSHIPS.wob.description}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center items-start md:items-end">
            <h3 className="text-2xl font-bold mb-6">Pronto para liderar?</h3>
            <Button
              as={Link}
              to="/associe-se"
              variant="yellow"
              size="lg"
              className="w-full md:w-auto"
            >
              Quero me Associar
            </Button>
            <p className="mt-4 text-gray-500 text-sm">
              Junte-se aos líderes do setor.
            </p>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm font-medium text-gray-400 border-t border-white/20 pt-12">
          {/* Plataforma */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4">
              Plataforma
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={EXTERNAL_PLATFORMS.memberPortal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ampro-yellow transition-colors"
                >
                  Login Associado
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_PLATFORMS.awards.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ampro-yellow transition-colors"
                >
                  AMPRO Awards
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_PLATFORMS.jobBoard.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ampro-yellow transition-colors"
                >
                  Vagas & Talentos
                </a>
              </li>
              <li>
                <Link to="/guias-e-referenciais" className="hover:text-ampro-yellow transition-colors">
                  Guias e Referenciais
                </Link>
              </li>
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4">
              Institucional
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/sobre" className="hover:text-ampro-yellow transition-colors">
                  Sobre a AMPRO
                </Link>
              </li>
              <li>
                <Link to="/estrutura-organizacional" className="hover:text-ampro-yellow transition-colors">
                  Estrutura
                </Link>
              </li>
              <li>
                <Link to="/diretorias-setoriais" className="hover:text-ampro-yellow transition-colors">
                  Diretorias Setoriais
                </Link>
              </li>
              <li>
                <Link to="/estatuto-social" className="hover:text-ampro-yellow transition-colors">
                  Estatuto Social
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/codigo-de-etica" className="hover:text-ampro-yellow transition-colors">
                  Código de Ética
                </Link>
              </li>
              <li>
                <Link to="/denunciemais" className="hover:text-ampro-yellow transition-colors">
                  Canal de Denúncias
                </Link>
              </li>
              <li>
                <Link to="/grv" className="hover:text-ampro-yellow transition-colors">
                  GRV
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4">
              Contato
            </h4>
            <ul className="space-y-2">
              <li>{CONTACT_INFO.address.street} - {CONTACT_INFO.address.city}</li>
              <li>
                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ampro-yellow transition-colors"
                >
                  {CONTACT_INFO.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-ampro-yellow transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-ampro-yellow transition-colors text-sm font-bold uppercase tracking-widest"
            >
              WhatsApp
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-ampro-yellow transition-colors text-sm font-bold uppercase tracking-widest"
            >
              Instagram
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-ampro-yellow transition-colors text-sm font-bold uppercase tracking-widest"
            >
              LinkedIn
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-ampro-yellow transition-colors text-sm font-bold uppercase tracking-widest"
            >
              YouTube
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
