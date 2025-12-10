import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { Layout } from '../components/layout';
import { Container, Section, Badge, Button } from '../components/ui';
import { CONTACT_INFO, SOCIAL_LINKS, EXTERNAL_PLATFORMS } from '../data/siteData';

const ContactPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <Section background="white" paddingY="xl" className="pt-32 md:pt-40">
        <Container>
          <Badge variant="default" className="mb-6">
            Fale Conosco
          </Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] mb-6">
            ENTRE EM<br />
            <span className="text-yellow-400">CONTATO</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Estamos à disposição para ajudar. Entre em contato pelos canais abaixo ou envie uma mensagem.
          </p>
        </Container>
      </Section>

      {/* Contact Info + Form */}
      <Section background="gray" paddingY="lg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-black tracking-tighter uppercase mb-8">
                Informações de Contato
              </h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Endereço</h3>
                    <p className="text-gray-600">
                      {CONTACT_INFO.address.street}<br />
                      {CONTACT_INFO.address.neighborhood} - {CONTACT_INFO.address.building}<br />
                      CEP: {CONTACT_INFO.address.cep}<br />
                      {CONTACT_INFO.address.city}, {CONTACT_INFO.address.state}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black text-white flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">WhatsApp</h3>
                    <a
                      href={CONTACT_INFO.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-yellow-600 font-bold hover:underline"
                    >
                      {CONTACT_INFO.whatsapp}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-400 flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">E-mail</h3>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-yellow-600 font-bold hover:underline block"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    <span className="text-sm text-gray-500">Relacionamento</span>
                    <br />
                    <a
                      href={`mailto:${CONTACT_INFO.legalEmail}`}
                      className="text-yellow-600 font-bold hover:underline block mt-2"
                    >
                      {CONTACT_INFO.legalEmail}
                    </a>
                    <span className="text-sm text-gray-500">Jurídico</span>
                  </div>
                </div>
              </div>

              {/* Press Contact */}
              <div className="mt-12 p-6 bg-white border-2 border-black">
                <h3 className="font-black text-lg mb-4">Assessoria de Imprensa</h3>
                <p className="text-gray-600 mb-4">
                  {CONTACT_INFO.pressContact.agency}
                </p>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>E-mail:</strong>{' '}
                    <a href={`mailto:${CONTACT_INFO.pressContact.email}`} className="text-yellow-600 hover:underline">
                      {CONTACT_INFO.pressContact.email}
                    </a>
                  </p>
                  <p>
                    <strong>Telefone:</strong> {CONTACT_INFO.pressContact.phone}
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="font-bold mb-4">Redes Sociais</h3>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-black text-white font-bold text-sm uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-black text-white font-bold text-sm uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-black text-white font-bold text-sm uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
                  >
                    YouTube
                  </a>
                  <a
                    href={SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-black text-white font-bold text-sm uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-black tracking-tighter uppercase mb-8">
                Envie uma Mensagem
              </h2>

              <form className="space-y-6 bg-white p-8 border-2 border-black">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold uppercase tracking-widest mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Seu nome"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-bold uppercase tracking-widest mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="Nome da empresa"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold uppercase tracking-widest mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="position" className="block text-sm font-bold uppercase tracking-widest mb-2">
                      Cargo
                    </label>
                    <input
                      type="text"
                      id="position"
                      name="position"
                      placeholder="Seu cargo"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-bold uppercase tracking-widest mb-2">
                    Assunto *
                  </label>
                  <select id="subject" name="subject" required>
                    <option value="">Selecione um assunto</option>
                    <option value="associacao">Quero me associar</option>
                    <option value="beneficios">Dúvidas sobre benefícios</option>
                    <option value="eventos">Eventos e capacitação</option>
                    <option value="diretorias">Participar de comitês</option>
                    <option value="imprensa">Assessoria de imprensa</option>
                    <option value="juridico">Questões jurídicas</option>
                    <option value="outro">Outro assunto</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold uppercase tracking-widest mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    placeholder="Como podemos ajudar?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-4 font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors border-2 border-black"
                >
                  Enviar Mensagem
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Ao enviar este formulário, você concorda com nossa política de privacidade.
                </p>
              </form>
            </div>
          </div>
        </Container>
      </Section>

      {/* Quick Links */}
      <Section background="black" paddingY="md">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <a
              href={EXTERNAL_PLATFORMS.memberPortal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 border border-white/20 text-white hover:bg-yellow-400 hover:text-black transition-colors group"
            >
              <h3 className="font-black text-lg mb-2">Portal do Associado</h3>
              <span className="text-sm text-gray-400 group-hover:text-black/70 flex items-center justify-center gap-2">
                Acesso Exclusivo <ExternalLink size={14} />
              </span>
            </a>

            <Link
              to="/beneficios"
              className="p-6 border border-white/20 text-white hover:bg-yellow-400 hover:text-black transition-colors"
            >
              <h3 className="font-black text-lg mb-2">Benefícios</h3>
              <span className="text-sm text-gray-400 group-hover:text-black/70">
                Conheça as vantagens
              </span>
            </Link>

            <Link
              to="/associe-se"
              className="p-6 bg-yellow-400 text-black hover:bg-white transition-colors"
            >
              <h3 className="font-black text-lg mb-2">Associe-se</h3>
              <span className="text-sm">
                Faça parte da AMPRO
              </span>
            </Link>
          </div>
        </Container>
      </Section>
    </Layout>
  );
};

export default ContactPage;
